"""Portable plan copies. Do not copy access grants, sensors or notification routing."""

import re

from .model import (
    bounded,
    consume,
    initial,
    iso,
    preview,
    save_med,
    text_field,
    validate_issue,
)


def photo(value):
    if not value:
        return ""
    if len(value) > 48000 or not re.fullmatch(
        r"data:image/jpeg;base64,/9j/[A-Za-z0-9+/=]+", value
    ):
        raise ValueError("Ungültiges Profilbild.")
    return value


def portable(entry):
    prefs = entry["settings"]
    state = entry["state"]
    return dict(
        format="medication-backup-v1",
        name=prefs["name"],
        profile={
            k: prefs[k]
            for k in (
                "person",
                "photo",
                "lead",
                "sort",
                "time",
                "refill",
                "appointments",
                "boxes",
                "language",
            )
            if k in prefs
        },
        state={
            k: state[k]
            for k in (
                "meds",
                "stock",
                "box",
                "sunday",
                "boxes",
                "duration",
                "gaps",
                "history",
                "journal",
                "past_bookings",
            )
            if k in state
        },
    )


def snapshot(src, today):
    boxes = bounded(src.get("boxes", 2), 1, 6)
    duration = src.get("duration", 7)
    if type(duration) != int or duration not in (7, 14, 21, 28):
        raise ValueError("Ungültiger Zeitraum.")
    out = dict(
        meds={},
        stock={},
        box=bounded(src["box"], 1, boxes),
        boxes=boxes,
        duration=duration,
        sunday=iso(src["sunday"]).isoformat(),
    )
    if (
        not isinstance(src["meds"], dict)
        or len(src["meds"]) > 100
        or set(src["stock"]) != set(src["meds"])
    ):
        raise ValueError("Bestände prüfen.")
    for name, row in src["meds"].items():
        if name != text_field(name, 60, True):
            raise ValueError("Ungültiger Name.")
        qty = bounded(src["stock"][name], 0, 4000000)
        if type(row["review"]) != bool or type(row["unset"]) != bool:
            raise ValueError("Ungültiger Status.")
        blank = row["review"] and row["slots"] == [[0] * 4] * 7
        check = {
            **row,
            "name": name,
            "original": None,
            "amount": "0",
            "slots": None if blank else row["slots"],
        }
        state = save_med({**initial(today), "stock": {}, "meds": {}}, check)
        med = state["meds"][name]
        med.update(review=row["review"], unset=row["unset"])
        if blank:
            med["slots"] = [[0] * 4] * 7
        if row.get("pause"):
            a, b = row["pause"]
            if iso(a) > iso(b):
                raise ValueError("Ungültige Pause.")
            med["pause"] = [a, b]
        if row.get("order"):
            o = row["order"]
            med["order"] = dict(
                q=bounded(o["q"], 1, 4000000),
                day=str(iso(o["day"])),
                due=str(iso(o["due"])),
            )
        if row.get("lots"):
            bounded(len(row["lots"]), 1, 150)
            med["lots"] = [
                dict(q=bounded(l["q"], 1, 4000000), end=str(iso(l["end"])))
                for l in row["lots"]
            ]
            consume(med, qty, 0, "")
        if any(n.casefold() == name.casefold() for n in out["meds"]):
            raise ValueError("Doppelter Name.")
        out["meds"][name] = med
        out["stock"][name] = qty
    bounded(len(src.get("gaps", [])), 0, 100)
    out["gaps"] = [validate_issue(g) for g in src.get("gaps", [])]
    preview({**out, "history": [], "journal": [], "revision": 0}, today)
    return out


def restore(doc, today):
    if doc.get("format") != "medication-backup-v1":
        raise ValueError("Ungültiges Backup.")
    src = doc["state"]
    s = snapshot(src, today)
    s.update(revision=0, history=[], journal=[])
    if "past_bookings" in src:
        periods = src["past_bookings"]
        if not isinstance(periods, list) or len(periods) > 16000:
            raise ValueError("Ungültiger Zeitraum.")
        s["past_bookings"] = []
        for period in periods:
            if not isinstance(period, dict) or not all(
                isinstance(period.get(k), str) for k in ("start", "end")
            ):
                raise ValueError("Ungültiger Zeitraum.")
            first, last = iso(period["start"]), iso(period["end"])
            if (last - first).days not in (6, 13, 20, 27):
                raise ValueError("Ungültiger Zeitraum.")
            s["past_bookings"].append(dict(start=str(first), end=str(last)))
    for h in src.get("history", [])[-50:]:
        s["history"].append(
            dict(start=str(iso(h["start"])), box=bounded(h["box"], 1, 6))
        )
    for e in src.get("journal", [])[-50:]:
        m = e["summary"]
        summary = dict(
            day=str(iso(m["day"])),
            title=text_field(m["title"], 180),
            note=text_field(m["note"], 15000),
        )
        if "note_en" in m:
            summary["note_en"] = text_field(m["note_en"], 15000)
        if "prepared_start" in m:
            summary["prepared_start"] = str(iso(m["prepared_start"]))
            summary["prepared_box"] = bounded(m["prepared_box"], 1, 6)
        s["journal"].append(dict(summary=summary, before=snapshot(e["before"], today)))
    return s
