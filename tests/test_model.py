"""Die Bestandsrechnung kann ohne laufendes Home Assistant getestet werden."""

from copy import deepcopy
from datetime import date

import pytest
from model import apply, deliver, fill, initial, preview

TODAY = date(2026, 12, 20)


@pytest.fixture
def state():
    return initial(TODAY)


def test_next_sunday_and_new_year(state):
    assert initial(date(2026, 12, 14)) == state
    info = preview(state)
    assert (info["active"], info["active_end"]) == ("2026-12-21", "2026-12-27")
    assert (info["start"], info["end"]) == ("2026-12-28", "2027-01-03")
    assert info["box"] == 2
    assert [(r["name"], r["deadline"]) for r in info["rows"] if r["deadline"]] == [
        ("Delta", "2026-12-27"),
        ("Beta", "2027-01-03"),
    ]


def test_stock_and_as_needed(state):
    before = deepcopy(state)
    result = fill(state, "2026-12-28")
    assert state == before
    assert result["stock"] == dict(
        Alpha=308, Beta=56, Gamma=126, Delta=8, Epsilon=108, Zeta=44, Eta=49, Theta=80
    )
    assert preview(result)["box"] == 1
    assert preview(result)["missing"] == ["Delta"]
    assert preview(result)["active"] == "2026-12-28"
    assert preview(result)["start"] == "2027-01-04"


def test_no_partial_booking_and_no_replay(state):
    new = fill(state, "2026-12-28")
    snapshot = deepcopy(new)
    with pytest.raises(ValueError, match="Woche"):
        fill(new, "2026-12-28")
    with pytest.raises(ValueError, match="Vorrat"):
        fill(new, "2027-01-04")
    assert new == snapshot


def test_delivery_and_exact_balance(state):
    new = fill(state, "2026-12-28")
    delivery = deliver(new, "Delta", "5")
    assert new["stock"]["Delta"] == 8
    assert preview(delivery)["box"] == 1
    result = fill(delivery, "2027-01-04")
    assert result["stock"]["Delta"] == 0
    assert preview(result)["box"] == 2
    assert preview(result)["missing"] == ["Beta", "Delta"]


def test_warning_threshold(state):
    # Two weeks is the default now. Existing three-week leads still apply.
    assert len(preview(deliver(state, "Delta", "12"))["alerts"]) == 1
    state["meds"]["Delta"]["lead"] = 21
    assert len(preview(deliver(state, "Delta", "12"))["alerts"]) == 2
    assert len(preview(deliver(state, "Delta", "19"))["alerts"]) == 1


@pytest.mark.parametrize(
    "qty", ["0", "0.1", "1.01", "-1", "10001", "NaN", "inf", "x", ""]
)
def test_invalid_amounts(state, qty):
    with pytest.raises(ValueError):
        deliver(state, "Theta", qty)


def test_delivery_revision_and_reset(state):
    args = {"name": "Delta", "amount": "0,25", "revision": 0}
    new = apply(state, "deliver_demo", args, TODAY)
    assert new["stock"]["Delta"] == 37
    with pytest.raises(ValueError, match="geändert"):
        apply(new, "deliver_demo", args, TODAY)
    reset = apply(new, "reset_demo", {"revision": 1}, TODAY)
    assert reset == {**state, "revision": 2}
    with pytest.raises(ValueError, match="geändert"):
        apply(reset, "fill_demo", {"week": "2026-12-28", "revision": 0}, TODAY)
