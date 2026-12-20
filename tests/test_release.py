"""Exercise the release with fictitious plans only."""

import json
from datetime import date, datetime
from types import SimpleNamespace

import pytest

from custom_components.medication_manager.model import (
    apply,
    deliver,
    fill,
    initial,
    preview,
)
from custom_components.medication_manager.plans import (
    allowed,
    change,
    migrate,
    normalize,
    reminder,
    scoped,
)
from custom_components.medication_manager.transfer import portable, restore

DAY = date(2026, 12, 20)
USER = SimpleNamespace(is_admin=False, id="e" * 32)
BASE = dict(
    start="2026-12-28",
    date="2027-01-01",
    slot=0,
    name="Alpha",
    amount="1",
    note="Friday",
)


def op(s, kind, **args):
    return apply(s, kind, dict(revision=s["revision"], **args), DAY)


def test_partial_fill_then_complete():
    s = initial(DAY)
    s["stock"]["Alpha"] = 24
    assert "Alpha" in preview(s)["missing"]
    partial = op(s, "gap", **BASE)
    view = preview(partial)
    assert not view["missing"]
    alpha = next(x for x in view["rows"] if x["name"] == "Alpha")
    assert alpha["cost"] == 6 and alpha["upcoming"][4] == [0] * 4
    assert alpha["slots"][4][0] == 4
    booked = fill(partial, view["start"])
    assert booked["stock"]["Alpha"] == 0 and not booked["gaps"][0]["pending"]
    with pytest.raises(ValueError):
        op(booked, "resolve", index=0, deduct=True)
    ready = deliver(booked, "Alpha", "2")
    done = op(ready, "resolve", index=0, deduct=True)
    assert not done["gaps"] and done["stock"]["Alpha"] == 4
    with pytest.raises(ValueError):
        op(done, "resolve", index=0, deduct=True)
    undone = op(done, "undo_demo")
    assert undone["gaps"] and undone["stock"]["Alpha"] == 8
    assert op(booked, "undo_demo")["gaps"] == partial["gaps"]


def test_note_only_and_prior():
    first = initial(DAY)
    flagged = op(first, "gap", start="2026-12-21", note="Week incomplete")
    assert flagged["stock"] == first["stock"]
    last = op(flagged, "resolve", index=0, deduct=False)
    assert last["stock"] == first["stock"]
    after = op(first, "gap", **{**BASE, "date": "2026-12-25", "start": "2026-12-21"})
    assert op(after, "resolve", index=0, deduct=True)["stock"]["Alpha"] == 332


@pytest.mark.parametrize(
    "extra",
    [
        dict(amount="2"),
        dict(date="2027-01-05"),
        dict(name="Theta"),
        dict(slot=2),
        dict(slot=-1),
        dict(date=""),
        dict(amount="-2"),
        dict(start="2027-03-01"),
    ],
)
def test_bad_issue(extra):
    with pytest.raises(ValueError):
        op(initial(DAY), "gap", **{**BASE, **extra})


@pytest.mark.parametrize("boxes,weeks", [(1, 1), (3, 2), (6, 4)])
def test_rotation(boxes, weeks):
    s = op(
        initial(DAY), "rotation", date="2026-12-22", boxes=boxes, weeks=weeks, box=boxes
    )
    s["stock"] = {key: 1000 for key in s["stock"]}
    v = preview(s)
    assert len(v["periods"]) == boxes
    assert v["periods"][-1]["box"] == boxes
    assert date.fromisoformat(v["start"]).weekday() == 2
    new = fill(s, v["start"])
    assert new["box"] == 1 and new["stock"]["Alpha"] == 1000 - 28 * weeks
    assert (date.fromisoformat(new["sunday"]) - date(2026, 12, 22)).days == 7 * weeks


def test_orders():
    s = initial(DAY)
    ordered = op(s, "order", name="Delta", amount="20", due="2026-12-22")
    assert not any("Delta" in w for w in preview(ordered, DAY)["alerts"])
    part = deliver(ordered, "Delta", "7")
    assert part["meds"]["Delta"]["order"]["q"] == 52
    assert any("Delta" in w for w in preview(part, date(2026, 12, 23))["alerts"])
    new = deliver(part, "Delta", "13")
    assert not new["meds"]["Delta"].get("order")
    assert new["stock"]["Delta"] == 116


def test_expiry_and_prn():
    s = initial(DAY)
    s["stock"]["Theta"] = 0
    a = deliver(s, "Theta", "6", expiry="2027-02-01")
    b = deliver(a, "Theta", "5", expiry="2026-12-31")
    c = op(b, "withdraw", name="Theta", amount="2.5")
    assert c["meds"]["Theta"]["lots"][0]["q"] == 10
    assert c["stock"]["Theta"] == 34
    assert b["meds"]["Theta"]["lots"][0]["q"] == 24
    d = op(c, "discard", name="Theta", index=0)
    assert d["stock"]["Theta"] == 24
    with pytest.raises(ValueError):
        op(d, "withdraw", name="Theta", amount="7")
    expired = deliver(s, "Theta", "4", expiry="2026-12-19")
    with pytest.raises(ValueError):
        op(expired, "withdraw", name="Theta", amount="1")
    with pytest.raises(ValueError):
        op(s, "withdraw", name="Alpha", amount="1")


def test_pause_and_expiry():
    s = initial(DAY)
    s["stock"]["Alpha"] = 0
    a = deliver(s, "Alpha", "7", expiry="2027-01-02")
    assert "Alpha" in preview(a)["missing"]
    b = op(a, "pause", name="Alpha", start="2026-12-28", end="2027-01-03")
    assert "Alpha" not in preview(b)["missing"]
    filled = fill(b, "2026-12-28")
    assert filled["stock"]["Alpha"] == 28
    assert "Alpha" in preview(filled)["missing"]


def test_permissions():
    db = normalize(migrate(initial(DAY), initial(DAY)))
    assert not scoped(db, "import", USER, DAY, ["ha"])["plans"]
    entry = db["plans"]["demo"]
    entry["settings"]["access"] = {USER.id: "read"}
    limited = scoped(db, "import", USER, DAY, ["ha"])
    assert limited["id"] == "demo" and len(limited["plans"]) == 1
    assert not limited["targets"] and "access" not in limited["options"]
    assert not allowed(db, "demo", USER, "deliver_demo")
    entry["settings"]["access"][USER.id] = "edit"
    assert allowed(db, "demo", USER, "deliver_demo") and allowed(
        db, "demo", USER, "gap"
    )
    assert not allowed(db, "import", USER, "deliver_demo")
    for action in ("settings", "export", "create", "archive", "restore", "test"):
        assert not allowed(db, "demo", USER, action)
    entry["archived"] = True
    assert not allowed(db, "demo", USER, "gap")


def test_backup_does_not_restore_sharing():
    s = op(initial(DAY), "gap", **BASE)
    s = op(s, "order", name="Alpha", amount="10", due="2026-12-22")
    s = deliver(s, "Alpha", "4", expiry="2027-01-20")
    db = normalize(migrate(s, None))
    item = db["plans"]["import"]
    item["settings"].update(
        target="ha", boxes=True, access={USER.id: "edit"}, sensors=True
    )
    assert "Box unvollständig" in reminder(item, datetime(2026, 12, 20, 13))
    doc = json.loads(json.dumps(portable(item)))
    assert USER.id not in str(doc)
    db, k = change(
        db,
        "import",
        "create",
        dict(version=0, mode="backup", name="Copy", backup=doc),
        DAY,
        ["ha"],
    )
    result = db["plans"][k]
    prefs = result["settings"]
    assert prefs["target"] == "off" and not prefs["access"] and not prefs["sensors"]
    assert preview(result["state"])["gaps"] == s["gaps"]
    assert op(result["state"], "undo_demo")["stock"]["Alpha"] == 336
    doc["state"]["journal"][0]["before"]["stock"]["Alpha"] = -5
    with pytest.raises(ValueError):
        restore(doc, DAY)


@pytest.mark.parametrize("role", ["read", "edit"])
def test_revoking_one_account_leaves_only_the_other_account_authorized(role):
    other = SimpleNamespace(is_admin=False, id="f" * 32)
    db = normalize(migrate(None, initial(DAY)))

    def share(access):
        options = db["plans"]["demo"]["settings"]
        data = dict(options, access=access, version=db["revision"])
        return change(db, "demo", "settings", data, DAY, ["ha"])[0]

    db = share({USER.id: role, other.id: "read"})
    assert scoped(db, "demo", USER, DAY, [])["role"] == role
    assert allowed(db, "demo", USER, "gap") == (role == "edit")

    db = share({other.id: "read"})
    revoked = scoped(db, "demo", USER, DAY, ["ha"])
    assert not revoked["id"] and not revoked["plans"] and not revoked["rows"]
    assert not revoked["targets"] and not allowed(db, "demo", USER, "gap")
    retained = scoped(db, "demo", other, DAY, ["ha"])
    assert retained["role"] == "read" and retained["rows"]
    assert "access" not in retained["options"]
    assert not allowed(db, "demo", other, "gap")
