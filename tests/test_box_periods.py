"""Calendar coverage must survive box reassignment, undo and backup."""

from datetime import date

import pytest

from custom_components.medication_manager.model import apply, initial, preview
from custom_components.medication_manager.plans import migrate
from custom_components.medication_manager.transfer import portable, restore

DAY = date(2028, 3, 6)


def change(state, action, **args):
    return apply(state, action, dict(revision=state["revision"], **args), DAY)


def setup():
    state = initial(date(2028, 3, 5))
    state["stock"] = {name: 1000 for name in state["stock"]}
    return state


def backup(state):
    return portable(migrate(state, None)["plans"]["import"])


@pytest.mark.parametrize("op", ["fill_demo", "prepared"])
def test_periods_are_independent_of_box_number_and_duration(op):
    original = setup()
    state = change(original, op, week="2028-03-13")
    for day, weeks in [("2028-03-05", 1), ("2028-03-10", 1), ("2028-02-25", 2)]:
        with pytest.raises(ValueError, match="Rotation"):
            change(state, "rotation", box=1, boxes=2, weeks=weeks, date=day)
    for day in ("2028-02-20", "2028-03-05"):
        with pytest.raises(ValueError, match="Rotation"):
            change(state, "reschedule", date=day)
    valid = change(state, "rotation", date="2028-03-12", box=2, boxes=2, weeks=1)
    assert preview(valid, DAY)["periods"][0]["booked"]
    assert change(state, "undo_demo") == {**original, "revision": 2}


def test_legacy_conflict_can_be_loaded_and_corrected_without_booking():
    state = change(setup(), "fill_demo", week="2028-03-13")
    state.update(sunday="2028-03-05", box=1)
    restored = restore(backup(state), DAY)
    assert preview(restored, DAY)["rotation_conflict"]
    for op in ("fill_demo", "prepared"):
        with pytest.raises(ValueError, match="Rotation"):
            change(restored, op, week="2028-03-13")
    fixed = change(restored, "reschedule", date="2028-03-12")
    assert not preview(fixed, DAY)["rotation_conflict"]
    assert fixed["stock"] == state["stock"]
    assert change(fixed, "fill_demo", week="2028-03-20")["stock"]["Alpha"] == 944


@pytest.mark.parametrize("op", ["fill_demo", "prepared"])
def test_booking_outlives_undo_window_and_can_be_restored(op):
    state = change(setup(), op, week="2028-03-13")
    for i in range(50):
        state = change(state, "correct_demo", name="Theta", amount=str(100 + i))
    doc = backup(state)
    restored = restore(doc, DAY)
    for candidate in (state, restored, change(restored, "undo_demo")):
        assert preview(candidate, DAY)["periods"][0]["booked"]
        with pytest.raises(ValueError, match="Rotation"):
            change(candidate, "reschedule", date="2028-03-05")
    doc["state"]["past_bookings"][0]["end"] = "2028-04-04"
    with pytest.raises(ValueError, match="Zeitraum"):
        restore(doc, DAY)


def test_current_box_remains_visible_after_early_batch():
    state = setup()
    assert not preview({**state, "sunday": "2028-06-11"}, DAY)["in_use"]
    ready = change(state, "prepared", week="2028-03-13")
    booked = change(ready, "fill_demo", week="2028-03-20", count=2)
    assert preview(booked, DAY)["in_use"] == dict(box=1, end="2028-03-12")
    assert preview(booked, date(2028, 3, 13))["in_use"] is None
