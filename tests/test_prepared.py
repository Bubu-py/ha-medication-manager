"""Existing plans can start with filled boxes and a separately counted balance."""

import json
from copy import deepcopy
from datetime import date, datetime
from types import SimpleNamespace

import pytest

from custom_components.medication_manager.model import apply, fill, initial, preview
from custom_components.medication_manager.plans import allowed, change, migrate, normalize, reminder, view
from custom_components.medication_manager.transfer import portable, restore

DAY = date(2026, 12, 21)


def existing(lead=7):
    state = initial(date(2026, 12, 20))
    state["stock"] = {"Alpha": 80 * 4, "Beta": 34 * 4}
    state["meds"] = {
        name: dict(state["meds"][name], slots=[[4] * n + [0] * (4 - n)] * 7, lead=lead)
        for name, n in [("Alpha", 4), ("Beta", 2)]
    }
    return state


def prepare(state):
    return apply(state, "prepared", dict(revision=state["revision"], week=preview(state)["start"]), DAY)


def test_existing_plan_through_two_more_fills():
    original = existing()
    db = normalize(migrate(original, None))
    db["plans"]["import"]["settings"].update(target="ha", sensors=True)
    saved = json.loads(json.dumps(db))
    info = view(saved, "import", DAY, [])
    assert [r["short_fill"] for r in info["rows"]] == ["2027-01-03"] * 2
    new, key = change(saved, "import", "prepared", dict(
        week=info["start"], revision=info["revision"], version=info["version"]
    ), DAY, ["ha"])
    assert saved == db
    entry = json.loads(json.dumps(new))["plans"][key]
    assert entry["settings"] == db["plans"][key]["settings"]
    state = entry["state"]
    assert state["stock"] == original["stock"] and state["meds"] == original["meds"]
    updated = preview(state, DAY)
    assert updated["in_use"] == dict(box=1, end="2026-12-27")
    assert updated["periods"][0]["box"] == 2 and updated["periods"][0]["booked"]
    assert (updated["sunday"], updated["box"], updated["start"]) == ("2026-12-27", 1, "2027-01-04")
    assert [(r["qty"], r["cost"], r["count"]) for r in updated["rows"]] == [
        (80, 28, 2), (34, 14, 2)
    ]
    assert not updated["alerts"]
    for row in updated["rows"]:
        assert (row["reorder_on"], row["short_fill"], row["short_start"]) == (
            "2027-01-03", "2027-01-10", "2027-01-18"
        )
    assert reminder(entry, datetime(2027, 1, 2, 12)) is None
    assert reminder(entry, datetime(2027, 1, 3, 12)) == "Vorrat nachbestellen"
    restored = restore(json.loads(json.dumps(portable(entry))), DAY)
    assert preview(restored, DAY)["periods"] == updated["periods"]
    assert restored["stock"] == state["stock"]
    assert apply(state, "undo_demo", {"revision": 1}, DAY) == {**original, "revision": 2}
    first = fill(state, "2027-01-04")
    assert first["stock"] == {"Alpha": 52 * 4, "Beta": 20 * 4}
    second = fill(first, "2027-01-11")
    assert second["stock"] == {"Alpha": 24 * 4, "Beta": 6 * 4}
    before = preview(second, date(2027, 1, 3))
    assert before["missing"] == ["Alpha", "Beta"]
    assert [r["deadline"] for r in before["rows"]] == ["2027-01-10"] * 2
    with pytest.raises(ValueError, match="Vorrat"):
        fill(second, "2027-01-18")


def test_only_confirmed_period_advances_without_changing_lots_or_gaps():
    state = existing(21)
    state["stock"]["Alpha"] = 4
    state["meds"]["Alpha"]["lots"] = [dict(q=4, end="2027-01-03")]
    state = apply(state, "gap", dict(
        revision=0, start="2026-12-28", date="2026-12-29", name="Alpha", slot=0, amount="1"
    ), DAY)
    before = deepcopy(state)
    with pytest.raises(ValueError, match="Vorrat"):
        fill(state, "2026-12-28")
    after = prepare(state)
    assert state == before
    assert after["meds"] == before["meds"] and after["stock"] == before["stock"]
    assert after["gaps"] == [dict(before["gaps"][0], pending=False)]
    assert [r["deadline"] for r in preview(after, DAY)["rows"]] == ["2026-12-27", "2027-01-10"]
    with pytest.raises(ValueError, match="Woche"):
        apply(after, "prepared", dict(revision=after["revision"], week="2026-12-28"), DAY)
    with pytest.raises(ValueError, match="geändert"):
        apply(after, "prepared", dict(revision=1, week="2027-01-04"), DAY)


def test_permissions_and_no_implicit_booking():
    state = existing()
    db = migrate(state, None)
    user = SimpleNamespace(is_admin=False, id="a")
    entry = db["plans"]["import"]
    entry["settings"]["access"]["a"] = "read"
    assert not allowed(db, "import", user, "prepared")
    entry["settings"]["access"]["a"] = "edit"
    assert allowed(db, "import", user, "prepared")
    old = deepcopy(db)
    for today in (DAY, date(2027, 1, 1)):
        assert view(db, "import", today, [])["start"] == "2026-12-28"
    assert old == db


@pytest.mark.parametrize("boxes,weeks", [(1, 1), (2, 2), (6, 4)])
def test_rotation_and_zero_lead(boxes, weeks):
    state = existing(0)
    state.update(box=boxes, boxes=boxes, duration=weeks * 7, sunday="2026-12-23")
    state["stock"]["Beta"] = 0
    after = prepare(state)
    assert after["box"] == 1
    assert after["stock"] == state["stock"]
    info = preview(after, DAY)
    assert (date.fromisoformat(info["sunday"]) - date(2026, 12, 23)).days == weeks * 7
    assert not info["alerts"] and "Beta" in info["missing"]
    assert preview(after, date.fromisoformat(info["sunday"]))["alerts"]


@pytest.mark.parametrize("lead", [7, 0])
def test_prepared_can_change_legacy_lead_without_changing_custom_values(lead):
    state = existing(21)
    state["meds"]["Beta"]["lead"] = 11
    before = deepcopy(state)
    result = apply(state, "prepared", dict(
        week="2026-12-28", revision=0, reset_lead=lead
    ), DAY)
    assert state == before
    assert result["meds"]["Alpha"]["lead"] == lead
    assert result["meds"]["Beta"]["lead"] == 11
    assert result["stock"] == state["stock"]
    assert not preview(result, DAY)["alerts"]
    assert apply(result, "undo_demo", {"revision": 1}, DAY) == {**state, "revision": 2}
    for bad in (-1, True, 366, "7"):
        with pytest.raises(ValueError):
            apply(state, "prepared", dict(week="2026-12-28", revision=0, reset_lead=bad), DAY)


def test_two_future_boxes_14_days_and_undo_after_restart():
    state = existing(21)
    state = apply(state, "prepared", dict(week="2026-12-28", revision=0, reset_lead=14), DAY)
    db = normalize(migrate(state, None))
    info = view(db, "import", DAY, [])
    assert [r["reorder_on"] for r in info["rows"]] == ["2026-12-27"] * 2
    assert not info["alerts"]
    options = info["fill_options"]
    assert [(o["box"], o["start"], o["end"]) for o in options] == [
        (1, "2027-01-04", "2027-01-10"), (2, "2027-01-11", "2027-01-17")
    ]
    assert [a["total"] for a in options[-1]["amounts"].values()] == [56, 28]
    assert not options[-1]["missing"]
    args = dict(week=info["start"], count=2, version=0, revision=1)
    new, key = change(db, "import", "fill_demo", args, DAY, [])
    reloaded = json.loads(json.dumps(new))
    after = view(reloaded, key, DAY, [])
    assert [r["qty"] for r in after["rows"]] == [24, 6]
    assert [p["start"] for p in after["periods"] if p["booked"]] == [
        "2026-12-28", "2027-01-04", "2027-01-11"
    ]
    assert after["start"] == "2027-01-18" and after["sunday"] == "2027-01-10"
    assert not after["alerts"]
    assert all(r["reorder_on"] == "2026-12-27" for r in after["rows"])
    assert [e["day"] for e in after["entries"][:2]] == ["2026-12-21"] * 2
    assert len(view(reloaded, key, date(2026, 12, 27), [])["alerts"]) == 2
    assert not view(reloaded, key, date(2026, 12, 26), [])["alerts"]
    with pytest.raises(ValueError, match="Fenster"):
        change(reloaded, key, "fill_demo", args, DAY, [])
    one_back = apply(reloaded["plans"][key]["state"], "undo_demo", dict(revision=3), DAY)
    assert one_back["stock"] == {"Alpha": 52 * 4, "Beta": 20 * 4}
    both_back = apply(one_back, "undo_demo", dict(revision=4), DAY)
    assert both_back == {**state, "revision": 5}


def test_batch_failure_does_not_consume_first_box_or_its_lots():
    state = existing(14)
    state["meds"]["Alpha"]["lots"] = [dict(q=80 * 4, end="2027-01-03")]
    db = migrate(state, None)
    old = deepcopy(db)
    options = view(db, "import", DAY, [])["fill_options"]
    assert not options[0]["missing"] and options[1]["missing"] == ["Alpha"]
    for count in (2, 0, 3, -1, True, 1.5):
        with pytest.raises(ValueError):
            change(db, "import", "fill_demo", dict(
                week="2026-12-28", count=count, version=0, revision=0
            ), DAY, [])
        assert db == old


def test_batch_skips_missing_units_only_once_and_honors_a_later_pause():
    state = existing(14)
    state["meds"]["Beta"]["pause"] = ["2027-01-04", "2027-01-05"]
    state = apply(state, "gap", dict(
        revision=0, start="2026-12-28", date="2026-12-28", name="Alpha", slot=0, amount="1"
    ), DAY)
    options = view(migrate(state, None), "import", DAY, [])["fill_options"]
    assert [o["amounts"]["Alpha"]["cost"] for o in options] == [27, 28]
    assert [o["amounts"]["Beta"]["cost"] for o in options] == [14, 10]
    after = apply(state, "fill_demo", dict(week="2026-12-28", revision=1, count=2), DAY)
    assert after["stock"] == {"Alpha": 25 * 4, "Beta": 10 * 4}
    assert not after["gaps"][0]["pending"]
    assert preview(after, DAY)["periods"][0]["booked"]


def test_changed_rotation_already_excludes_prior_box_and_can_confirm_it():
    state = existing(14)
    wrong = apply(state, "rotation", dict(
        revision=0, box=2, boxes=2, date="2026-12-27", weeks=1
    ), DAY)
    assert preview(wrong, DAY)["periods"][0] == dict(
        box=1, start="2026-12-28", end="2027-01-03", booked=False
    )
    corrected = apply(wrong, "rotation", dict(
        revision=1, box=1, boxes=2, date="2026-12-27", weeks=1
    ), DAY)
    result = apply(corrected, "prepared", dict(revision=2, week="2026-12-28"), DAY)
    assert result["stock"] == state["stock"] and result["sunday"] == "2026-12-27"
    entry = migrate(result, None)["plans"]["import"]
    for s in (result, restore(portable(entry), DAY)):
        info = preview(s, DAY)
        assert info["box"] == 1 and info["start"] == "2027-01-04"
        assert info["periods"][0] == dict(
            box=2, start="2026-12-28", end="2027-01-03", booked=True
        )
        assert not info["alerts"] and info["rows"][0]["reorder_on"] == "2026-12-27"
        with pytest.raises(ValueError, match="Woche"):
            apply(s, "prepared", dict(revision=s["revision"], week="2026-12-28"), DAY)
