"""Plan-specific shortcuts and destructive actions, with synthetic fixtures only."""

from copy import deepcopy
from datetime import date
from types import SimpleNamespace

import pytest

from custom_components.medication_manager.model import apply, fill, initial, preview
from custom_components.medication_manager.plans import allowed, change, migrate, scoped
from custom_components.medication_manager.transfer import portable, restore

DAY = date(2026, 12, 20)
ADMIN = SimpleNamespace(is_admin=True)
MON = dict(name="Alpha", date="2026-12-28", slot=0, amount="1")
TUE = dict(name="Beta", date="2026-12-29", slot=0, amount="0,75")


def gaps(state, *items, start="2026-12-28"):
    data = dict(start=start, items=list(items), revision=state["revision"])
    return apply(state, "gap", data, DAY)


def test_multiple_dates_one_booking_and_undo():
    s = initial(DAY)
    s["meds"]["Alpha"]["slots"][0][2] = 2
    partial = gaps(
        s, MON, {**MON, "slot": 2, "amount": "0.5"}, TUE, dict(note="Check box")
    )
    assert partial["stock"] == s["stock"]
    assert len(partial["journal"]) == partial["revision"] == 1
    assert len(partial["gaps"]) == 4
    rows = {r["name"]: r for r in preview(partial)["rows"]}
    assert rows["Alpha"]["upcoming"][0] == [0] * 4
    assert rows["Beta"]["upcoming"][1] == [5, 0, 0, 0]
    assert rows["Alpha"]["slots"][0] == [4, 0, 2, 0]
    assert apply(partial, "undo_demo", {"revision": 1}, DAY) == {**s, "revision": 2}
    booked = fill(partial, "2026-12-28")
    assert booked["stock"]["Alpha"] == s["stock"]["Alpha"] - 24
    assert booked["stock"]["Beta"] == s["stock"]["Beta"] - 53
    assert all(not g["pending"] for g in booked["gaps"])
    backup = portable(migrate(booked, None)["plans"]["import"])
    assert restore(backup, DAY)["gaps"] == booked["gaps"]


@pytest.mark.parametrize("bad", [
    MON, {**TUE, "slot": 1}, {**TUE, "date": "2027-01-04"},
    {**TUE, "name": "Theta"}, {**TUE, "name": "Epsilon"},
    {**TUE, "amount": "0.3"}, {**TUE, "amount": "2.25"}, None,
])
def test_bad_entry_rejects_whole_selection(bad):
    s = initial(DAY)
    old = deepcopy(s)
    with pytest.raises(ValueError):
        gaps(s, MON, bad)
    assert old == s


def test_non_monday_start_multiweek_and_pause():
    s = apply(
        initial(DAY),
        "rotation",
        dict(revision=0, date="2026-12-22", weeks=4, boxes=1, box=1),
        DAY,
    )
    start = "2026-12-23"
    last = dict(name="Beta", date="2027-01-19", slot=0, amount="1")
    assert len(gaps(s, MON, last, start=start)["gaps"]) == 2
    s["meds"]["Beta"]["pause"] = ["2027-01-18", "2027-01-19"]
    with pytest.raises(ValueError):
        gaps(s, MON, last, start=start)
    with pytest.raises(ValueError):
        gaps(s, start=start)


@pytest.mark.parametrize("started", [False, True])
def test_partial_quantity_respects_remaining_and_history(started):
    s = initial(DAY)
    if started:
        s = fill(s, "2026-12-28")
    half = {**MON, "amount": "0.5"}
    a = gaps(s, {**half, "note": "Check"})
    with pytest.raises(ValueError):
        gaps(a, MON)
    b = gaps(a, half)
    assert b["stock"] == s["stock"]
    assert len(b["gaps"]) == 1
    assert b["gaps"][0]["q"] == 4
    assert b["gaps"][0]["note"] == "Check"
    assert b["gaps"][0]["pending"] is not started
    assert a["gaps"][0]["q"] == 2
    assert a["journal"][-1]["before"]["gaps"] == []


def edit(db, key, op, **args):
    return change(db, key, op, {"version": db["revision"], **args}, DAY, [])


def test_delete_plan_permissions_confirmation_and_revision():
    db = migrate(initial(DAY), initial(DAY))
    user = SimpleNamespace(is_admin=False, id="a" * 32)
    db["plans"]["import"]["settings"]["access"] = {user.id: "edit"}
    assert not allowed(db, "import", user, "delete_plan")
    assert allowed(db, "import", ADMIN, "delete_plan")
    for args in ({}, {"confirm": "Beispielplan"}, {"confirm": "Mein Plan", "version": -1}):
        with pytest.raises(ValueError):
            edit(db, "import", "delete_plan", **args)
    result, key = edit(db, "import", "delete_plan", confirm="Mein Plan")
    assert key == result["default"] == "demo"
    assert result["plans"] == {"demo": db["plans"]["demo"]}
    assert not scoped(result, "import", user, DAY, [])["plans"]
    assert len(db["plans"]) == 2
    with pytest.raises(ValueError):
        edit(result, "import", "delete_plan", confirm="Mein Plan")


def test_delete_last_and_archived_from_empty_view():
    db = migrate(initial(DAY), initial(DAY))
    db, _ = edit(db, "demo", "archive")
    db, key = edit(db, "import", "delete_plan", confirm="Mein Plan")
    view = scoped(db, key, ADMIN, DAY, [])
    assert not key and not view["id"] and not view["rows"]
    assert view["role"] == "admin" and view["plans"][0]["archived"]
    db, key = edit(db, "demo", "delete_plan", confirm="Beispielplan")
    assert not key and not db["plans"] and not db["default"]
    db, key = edit(db, "", "create", name="Mein Plan", mode="blank")
    assert key and db["default"] == key
