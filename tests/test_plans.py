from copy import deepcopy
from datetime import date, datetime

import pytest

from custom_components.medication_manager.model import (
    apply,
    deliver,
    fill,
    import_profile,
    initial,
    preview,
)
from custom_components.medication_manager.plans import (
    change,
    migrate,
    reminder,
    settings,
    view,
)

DAY = date(2026, 12, 20)
TARGETS = ["ha", "mobile_app_test"]


def edit(db, key, op, **args):
    return change(db, key, op, {"version": db["revision"], **args}, DAY, TARGETS)


def draft():
    return import_profile([dict(name="A", mode="fixed", daily=[1, 0, 0, 0])], DAY)


def test_unknown_receipts_and_undo():
    a = deliver(draft(), "A", "28")
    b = deliver(a, "A", "30", "4")
    assert preview(a)["rows"][0]["count"] is None
    assert preview(b)["rows"][0]["qty"] == 62
    assert not b["meds"]["A"]["unset"] and b["meds"]["A"]["review"]
    with pytest.raises(ValueError):
        deliver(b, "A", "2", "0")
    c = apply(b, "undo_demo", {"revision": 2}, DAY)
    assert c == {**a, "revision": 3}


def test_unknown_vs_zero():
    a = apply(draft(), "accept_import", {"revision": 0}, DAY)
    b = deliver(a, "A", "7")
    assert preview(b)["missing"] and not preview(b)["alerts"]
    with pytest.raises(ValueError):
        fill(b, preview(b)["start"])
    c = deliver(a, "A", "7", "0")
    assert preview(c)["rows"][0]["count"] == 1
    assert not preview(c)["booked"]
    assert preview(fill(c, preview(c)["start"]))["booked"]
    d = apply(b, "correct_demo", {"revision": 2, "name": "A", "amount": "7"}, DAY)
    assert d["meds"] == c["meds"] and d["stock"] == c["stock"]


def test_import_open_and_prn():
    state = import_profile(
        [dict(name="B", mode="open"), dict(name="C", mode="prn")], DAY
    )
    for name in ("B", "C"):
        state = deliver(state, name, "1")
    with pytest.raises(ValueError):
        apply(state, "accept_import", {"revision": 2}, DAY)
    a = import_profile(
        [dict(name="A", mode="fixed", daily=[1, 0, 0, 0]), dict(name="B", mode="prn")],
        DAY,
    )
    b = apply(deliver(a, "A", "7", "0"), "accept_import", {"revision": 1}, DAY)
    assert fill(b, preview(b)["start"])["stock"] == dict(A=0, B=0)


def test_migration_and_isolation():
    old = deliver(draft(), "A", "20")
    example = initial(DAY)
    original = deepcopy([old, example])
    db = migrate(old, example)
    data = view(db, "", DAY, TARGETS)
    assert data["id"] == "import" and data["canUndo"] and len(data["plans"]) == 2
    new, k = edit(db, "import", "deliver_demo", name="A", amount="2", revision=1)
    assert new["plans"]["demo"] == db["plans"]["demo"]
    assert [old, example] == original
    with pytest.raises(ValueError):
        edit(new, k, "archive", version=0)
    with pytest.raises(ValueError):
        edit(new, k, "create", mode="blank", name=" mein PLAN ")


def test_plan_lifecycle():
    db = migrate(None, None)
    assert not view(db, "", DAY, TARGETS)["id"]
    db, k = edit(db, "", "create", mode="blank", name="Eins")
    assert db["default"] == k and not view(db, k, DAY, TARGETS)["rows"]
    db, j = edit(db, k, "create", mode="example", name="Zwei")
    opts = {**settings("Umbenannt"), "target": "mobile_app_test", "default": True}
    db, _ = edit(db, j, "settings", **opts)
    assert db["default"] == j
    db, active = edit(db, j, "archive")
    assert active == k and db["plans"][j]["settings"]["target"] == "off"
    db, active = edit(db, k, "archive")
    assert active == ""
    db, active = edit(db, j, "restore")
    assert active == db["default"] == j and view(db, j, DAY, TARGETS)["rows"]


@pytest.mark.parametrize(
    "bad",
    [
        {"target": "mobile_app_unknown"},
        {"time": "24:00"},
        {"lead": -1},
        {"lead": True},
        {"target": "ha", "refill": False, "appointments": False},
    ],
)
def test_bad_options(bad):
    db = migrate(None, initial(DAY))
    with pytest.raises(ValueError):
        edit(db, "demo", "settings", **{**settings("A"), **bad})


def test_reminders():
    db = migrate(None, initial(DAY))
    now = datetime(2026, 12, 20, 9, 0)
    assert not reminder(db["plans"]["demo"], now)
    db, _ = edit(
        db, "demo", "settings", **{**settings("Privat"), "target": "ha", "boxes": True}
    )
    entry = db["plans"]["demo"]
    assert not reminder(entry, now.replace(hour=8, minute=59))
    assert reminder(entry, now) == "Vorrat nachbestellen · Wochenbox prüfen"
    assert not reminder({**entry, "archived": True}, now)
    entry["lastSent"] = DAY.isoformat()
    assert not reminder(entry, now.replace(hour=23))
    assert reminder(entry, now.replace(day=21))
    entry["settings"].update(refill=False, boxes=False)
    assert not reminder(entry, now.replace(day=21))
    entry["state"]["meds"]["Alpha"].update(since="2026-09-21", months=3)
    assert reminder(entry, now.replace(day=21)) == "Prüftermin fällig"


def test_reschedule():
    db = migrate(None, initial(DAY))
    with pytest.raises(ValueError):
        edit(db, "demo", "reschedule", revision=0, date="2026-12-21")
    new, _ = edit(db, "demo", "reschedule", revision=0, date="2026-12-27")
    info = view(new, "demo", DAY, TARGETS)
    assert info["sunday"] == "2026-12-27"
    assert info["entries"][0]["day"] == DAY.isoformat()
    assert (
        new["plans"]["demo"]["state"]["stock"] == db["plans"]["demo"]["state"]["stock"]
    )
