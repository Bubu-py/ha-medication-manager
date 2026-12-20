import json
from copy import deepcopy
from datetime import date

import pytest
from model import apply, fill, import_profile, initial, preview, review_date, upgrade

TODAY = date(2026, 12, 20)


def action(state, op, **kwargs):
    return apply(state, op + "_demo", {"revision": state["revision"], **kwargs}, TODAY)


def sample():
    return dict(
        name="Probe",
        strength="X",
        pack=30,
        lead=7,
        slots=[[0, 2, 0, 0] for _ in range(7)],
        amount="17,5",
    )


def test_storage_02():
    old = dict(
        sunday="2026-12-27",
        revision=2,
        history=[{"start": "2026-12-28", "box": 2}],
        stock=dict(
            Alpha=308,
            Beta=56,
            Gamma=126,
            Delta=408,
            Epsilon=108,
            Zeta=44,
            Eta=49,
            Theta=80,
        ),
    )
    state = upgrade(old)
    assert upgrade(state) == state
    info = preview(state)
    assert info["box"] == 1 and not info["canUndo"]
    assert info["start"] == "2027-01-04"
    assert next(row for row in info["rows"] if row["name"] == "Delta")["qty"] == 102
    assert len(info["alerts"]) == 1 and "Beta" in info["alerts"][0]


def test_crud_and_undo_across_restart():
    state = initial(TODAY)
    seq = [state]
    seq.append(action(seq[-1], "save", **sample()))
    seq.append(
        action(
            seq[-1],
            "save",
            **{**sample(), "original": "Probe", "name": "Test", "amount": "0"},
        )
    )
    assert seq[-1]["stock"]["Test"] == 70
    seq.append(action(seq[-1], "correct", name="Test", amount="7", reason="Zählung"))
    seq.append(action(seq[-1], "deliver", name="Test", amount="3,25"))
    seq.append(action(seq[-1], "fill", week="2026-12-28"))
    assert seq[-1]["stock"]["Test"] == 27
    seq.append(action(seq[-1], "delete", name="Test"))
    current = json.loads(json.dumps(seq[-1]))
    for old in reversed(seq[:-1]):
        current = action(current, "undo")
        assert {**old, "revision": current["revision"]} == current
    with pytest.raises(ValueError):
        action(current, "undo")


def test_import_must_be_verified():
    state = import_profile(
        [dict(name="Probe", mode="fixed", daily=[0, 0.5, 0, 0], extra=True)], TODAY
    )
    row = preview(state)["rows"][0]
    assert row["count"] is None and row["review"] and row["unset"]
    assert not preview(state)["alerts"]
    with pytest.raises(ValueError):
        action(state, "fill", week="2026-12-28")
    delivered = action(state, "deliver", name="Probe", amount="2")
    assert preview(delivered)["rows"][0]["qty"] == 2
    assert preview(delivered)["rows"][0]["unset"]
    assert preview(delivered)["rows"][0]["review"]
    checked = action(delivered, "save", original="Probe", extra=True, **sample())
    assert fill(checked, "2026-12-28")["stock"]["Probe"] == 56
    assert preview(action(checked, "undo"))["rows"][0]["review"]


def test_prn_and_open_entries():
    state = import_profile(
        [dict(name="A", mode="prn"), dict(name="B", mode="open")], TODAY
    )
    assert state["meds"]["A"]["slots"] is None
    assert len(state["meds"]["B"]["slots"]) == 7
    with pytest.raises(ValueError):
        action(
            state,
            "save",
            original="B",
            name="B",
            lead=0,
            amount="3",
            slots=state["meds"]["B"]["slots"],
        )


@pytest.mark.parametrize(
    "bad",
    [
        {"name": "bETa"},
        {"slots": []},
        {"slots": [[1] * 4] * 6},
        {"slots": [[0, 0, -1, 0]] * 7},
        {"slots": [[True] * 4] * 7},
        {"lead": -1},
        {"lead": 1.5},
        {"pack": 0},
        {"months": 0},
    ],
)
def test_bad_entry_no_partial_change(bad):
    state = initial(TODAY)
    old = deepcopy(state)
    with pytest.raises(ValueError):
        action(state, "save", **{**sample(), **bad})
    assert state == old


def test_per_product_lead():
    first = action(initial(TODAY), "save", **{**sample(), "amount": "7"})
    assert not next(r for r in preview(first)["rows"] if r["name"] == "Probe")[
        "deadline"
    ]
    next_state = action(first, "save", original="Probe", **{**sample(), "lead": 14})
    assert (
        next(r for r in preview(next_state)["rows"] if r["name"] == "Probe")["deadline"]
        == "2027-01-03"
    )


def test_month_end():
    assert review_date("2026-11-30", 3) == "2027-02-28"
    assert review_date("2027-11-30", 3) == "2028-02-29"
    assert review_date("", 3) is None


def test_limit_and_no_recursion():
    state = initial(TODAY)
    for _ in range(53):
        state = action(state, "deliver", name="Alpha", amount="1")
    assert len(state["journal"]) == 50
    assert all("journal" not in e["before"] for e in state["journal"])
