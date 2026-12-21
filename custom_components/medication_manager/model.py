"""Inventory calculations. Quantities are stored as whole quarter units."""

import re
from calendar import monthrange
from datetime import date, timedelta
from decimal import Decimal

# Example stock in tablets, then daily quarter units from Monday to Sunday.
# As-needed items are deducted separately.
PLAN = {
    "Alpha": (84, [4] * 7),
    "Beta": (28, [8] * 7),
    "Gamma": (35, [2] * 7),
    "Delta": (9, [4] * 7),
    "Epsilon": (30, [4, 0, 4, 0, 4, 0, 0]),
    "Zeta": (12, [0] * 6 + [4]),
    "Eta": (14, [1] * 7),
    "Theta": (20, None),
}
LEAD_DAYS = 14

LIMIT = 50
ROTATION_CONFLICT = (
    "Dieser Zeitraum oder eine spätere Box ist schon vorbereitet. Bitte die Rotation prüfen."
)


def defaults():
    return {
        name: dict(
            strength="",
            pack=None,
            lead=LEAD_DAYS,
            ingredient="",
            form="Tablette",
            note="",
            extra=False,
            review=False,
            unset=False,
            months=None,
            since="",
            slots=[[q, 0, 0, 0] for q in daily] if daily else None,
        )
        for name, (_, daily) in PLAN.items()
    }


def initial(today: date) -> dict:
    sunday = today + timedelta(days=6 - today.weekday())
    return dict(
        gaps=[],
        boxes=2,
        duration=7,
        sunday=sunday.isoformat(),
        stock={k: v * 4 for k, (v, _) in PLAN.items()},
        meds=defaults(),
        history=[],
        box=2,
        journal=[],
        revision=0,
    )


def upgrade(state: dict) -> dict:
    """Preserve stock and read-only fill history when migrating daily totals."""
    if "meds" in state:
        return state
    if set(state["stock"]) != set(PLAN):
        raise ValueError("Unbekannter Altbestand. Demo-Daten bleiben unverändert.")
    return {
        **state,
        "meds": defaults(),
        "box": 2 - len(state["history"]) % 2,
        "journal": [],
        "revision": state.get("revision", 0),
    }


def quantity(value, *, zero=False, maximum=10000):
    raw = str(value).strip().replace(",", ".")
    if re.fullmatch(r"[0-9]{1,7}(?:\.[0-9]{1,2})?", raw):
        q = Decimal(raw) * 4
        if int(q) == q and (0 if zero else 1) <= q <= 4 * maximum:
            return int(q)
    raise ValueError(
        f"Bitte eine Menge von {'0' if zero else '0,25'} bis {maximum} in Viertelschritten eingeben."
    )


def fmt(q):
    return str(Decimal(q) / 4).replace(".", ",")


def fmt_en(q):
    return str(Decimal(q) / 4)


def cost(med):
    return sum(map(sum, med["slots"] or []))


def review_date(since, months):
    if months is not None and (type(months) is not int or not 1 <= months <= 120):
        raise ValueError("Prüfintervall zwischen 1 und 120 Monaten angeben.")
    if not since:
        return None
    if not months:
        raise ValueError("Bitte auch das Prüfintervall ergänzen.")
    start = date.fromisoformat(since)
    year, m = divmod(start.month - 1 + months, 12)
    last = monthrange(start.year + year, m + 1)[1]
    return date(start.year + year, m + 1, min(start.day, last)).isoformat()


def iso(value):
    day = date.fromisoformat(value)
    if not 1900 <= day.year <= 2200 or value != day.isoformat():
        raise ValueError("Ungültiges Datum.")
    return day


def bounded(value, low, high):
    if type(value) is not int or not low <= value <= high:
        raise ValueError(f"Wert außerhalb des Bereichs {low}–{high}.")
    return value


def paused(med, day):
    return bool(med.get("pause") and med["pause"][0] <= day <= med["pause"][1])


def grid(med, start, duration):
    return [
        [0] * 4 if paused(med, day.isoformat()) else list(med["slots"][day.weekday()])
        for day in (start + timedelta(days=i) for i in range(duration))
    ]


def consume(med, stock, wanted, until):
    """Undated remainder is used after dated lots, never use expired units."""
    remaining = stock - sum(lot["q"] for lot in med.get("lots", []))
    if remaining < 0:
        raise ValueError("Packungsbestand prüfen.")
    lots = []
    for lot in sorted(med.get("lots", []), key=lambda x: x["end"]):
        take = min(wanted, lot["q"]) if lot["end"] >= until else 0
        wanted -= take
        if lot["q"] > take:
            lots.append({**lot, "q": lot["q"] - take})
    if wanted > remaining:
        raise ValueError("Zu wenig gültiger Vorrat.")
    return {**med, "lots": lots} if med.get("lots") else med


def coverage(med, stock, start, duration):
    normal = cost(med) * (duration // 7)
    if not normal or med["review"] or med["unset"]:
        return None
    periods = 0
    while med.get("lots") or (
        med.get("pause") and med["pause"][1] >= start.isoformat()
    ):
        end = start + timedelta(days=duration - 1)
        expired = sum(x["q"] for x in med.get("lots", []) if x["end"] < end.isoformat())
        if expired:
            stock -= expired
            med = {
                **med,
                "lots": [x for x in med["lots"] if x["end"] >= end.isoformat()],
            }
        if (
            med.get("pause")
            and paused(med, start.isoformat())
            and paused(med, end.isoformat())
        ):
            span = (iso(med["pause"][1]) - start).days + 1
            jump = span // duration
            periods += jump
            start += timedelta(days=duration * jump)
            continue
        if not med.get("lots") and (
            not med.get("pause") or med["pause"][1] < start.isoformat()
        ):
            break
        need = sum(map(sum, grid(med, start, duration)))
        if stock < need:
            return periods
        med = consume(med, stock, need, end.isoformat())
        stock -= need
        start += timedelta(days=duration)
        periods += 1
    return periods + stock // normal


def booked_period(entry):
    """Read both regular fills (including old journals) and explicit confirmations."""
    summary = entry["summary"]
    if not summary["title"].startswith("Box "):
        return None
    old = entry["before"]
    duration = old.get("duration", 7)
    if "prepared_start" in summary:
        first = iso(summary["prepared_start"])
    else:
        first = iso(old["sunday"]) + timedelta(
            days=1 + (old.get("boxes", 2) - 1) * duration
        )
    return first, first + timedelta(days=duration - 1)


def booked_periods(state):
    """Physical box numbers can change. Coverage belongs to calendar dates."""
    periods = {
        (iso(p["start"]), iso(p["end"])) for p in state.get("past_bookings", [])
    }
    for old in state.get("history", []):
        first = iso(old["start"])
        periods.add((first, first + timedelta(days=6)))
    for entry in state["journal"]:
        if period := booked_period(entry):
            periods.add(period)
    return periods


def check_rotation(state, day, boxes, duration):
    start = day + timedelta(days=1 + (boxes - 1) * duration)
    if any(last >= start for _, last in booked_periods(state)):
        raise ValueError(ROTATION_CONFLICT)


def preview(state: dict, today=None) -> dict:
    day = date.fromisoformat(
        state["sunday"]
    )  # historical storage key for next fill date
    today = today or day
    boxes, duration = state.get("boxes", 2), state.get("duration", 7)
    start = day + timedelta(days=1 + (boxes - 1) * duration)
    end = start + timedelta(days=duration - 1)
    rows, alerts, missing = [], [], []
    gaps = state.get("gaps", [])
    current = [g for g in gaps if g["pending"]]
    if any(
        g["start"] != str(start)
        or g["end"] != str(end)
        or g["box"] != state["box"]
        or (g["name"] and g["name"] not in state["meds"])
        for g in current
    ):
        raise ValueError("Zuerst offene Hinweise der nächsten Box bearbeiten.")
    for name, med in state["meds"].items():
        qty = state["stock"][name]
        slots = grid(med, start, duration) if med["slots"] else None
        for g in current:
            if g["name"] == name and g["q"]:
                i, j = (iso(g["date"]) - start).days, g["slot"]
                if not slots or not 0 <= i < duration or slots[i][j] < g["q"]:
                    raise ValueError(
                        "Fehlmenge ist größer als die geplante Menge an diesem Termin."
                    )
                slots[i][j] -= g["q"]
        need = sum(map(sum, slots or []))
        count = coverage(med, qty, start, duration)
        # A fill can be days or weeks before the first day of use. Keep the
        # reminder, preparation and use dates separate. Very large balances
        # can outlast the range of datetime.date.
        short_fill = short_start = reorder_on = deadline = None
        if count is not None and count * duration <= (date.max - start).days:
            offset = timedelta(days=count * duration)
            short_fill = (day + offset).isoformat()
            short_start = (start + offset).isoformat()
            reorder_on = (day + offset - timedelta(days=med["lead"])).isoformat()
            if today.isoformat() >= reorder_on:
                deadline = short_fill
        order = med.get("order")
        late = bool(order and order["due"] <= today.isoformat())
        expiry = [
            x
            for x in med.get("lots", [])
            if x["end"] <= (today + timedelta(days=30)).isoformat()
        ]
        rows.append(
            dict(
                name=name,
                qty=qty / 4,
                cost=need / 4,
                count=count,
                upcoming=slots,
                daily=[sum(d) / 4 for d in slots] if slots else None,
                expiry=expiry,
                short_fill=short_fill,
                short_start=short_start,
                reorder_on=reorder_on,
                deadline=deadline,
                late=late,
                paused=paused(med, today.isoformat()),
                due=review_date(med.get("since"), med.get("months")),
                **med,
            )
        )
    rows.sort(key=lambda r: (r["count"] is None, r["count"] or 0, r["name"]))
    for row in rows:
        if row["deadline"] and not row.get("order") or row["late"]:
            alerts.append(
                row["name"] + " · " + (row["deadline"] or row["order"]["due"])
            )
        available = state["stock"][row["name"]] - sum(
            l["q"] for l in row.get("lots", []) if l["end"] < str(end)
        )
        if row["review"] or (
            row["cost"] and (available < row["cost"] * 4 or row["unset"])
        ):
            missing.append(row["name"])
    entries = [e["summary"] for e in reversed(state["journal"])]
    for item in reversed(state["history"][-LIMIT:]):
        if len(entries) >= LIMIT:
            break
        entries.append(
            dict(day=item["start"], title=f"Box {item['box']} · übernommen", note="0.2")
        )
    # Include booked periods still in use or prepared ahead, even when they
    # have moved outside the usual rotation window. Read old journals too.
    booked = booked_periods(state)
    rotation_conflict = any(last >= start for _, last in booked)
    periods = []
    prior = min(LIMIT, max(0, (day - today).days // duration + 1)) if booked else 0
    for i in range(-prior, boxes):
        first = day + timedelta(days=i * duration + 1)
        last = first + timedelta(days=duration - 1)
        box = (state["box"] + i) % boxes + 1
        recorded = (first, last) in booked
        if i < 0 and (not recorded or last < today):
            continue
        periods.append(dict(box=box, start=str(first), end=str(last), booked=recorded))
    in_use = None
    offset = (day - today).days // duration
    # After an early batch fill the current period can be several steps back.
    # Require nearby evidence before extrapolating beyond a single period.
    current_end = day - timedelta(days=offset * duration)
    current_visible = any(p["start"] <= str(today) <= p["end"] for p in periods)
    nearby_booking = any(
        (
            current_end + timedelta(days=i * duration + 1),
            current_end + timedelta(days=(i + 1) * duration),
        ) in booked
        for i in range(boxes)
    )
    if offset >= 0 and not current_visible and (offset == 0 or nearby_booking):
        in_use = dict(box=(state["box"] - 1 - offset) % boxes + 1, end=str(current_end))
    return dict(
        rows=rows,
        in_use=in_use,
        rotation_conflict=rotation_conflict,
        alerts=alerts,
        missing=missing,
        box=state["box"],
        booked=any(p["booked"] for p in periods),
        gaps=gaps,
        periods=periods,
        boxes=boxes,
        duration=duration,
        start=start.isoformat(),
        end=end.isoformat(),
        sunday=state["sunday"],
        active=periods[-boxes]["start"],
        active_end=periods[-boxes]["end"],
        entries=entries,
        canUndo=bool(state["journal"]),
        revision=state["revision"],
    )


def commit(state, title, note, *, note_en=None, **changes):
    before = {k: state[k] for k in ("meds", "stock", "box", "sunday")}
    before["gaps"] = state.get("gaps", [])
    before.update(boxes=state.get("boxes", 2), duration=state.get("duration", 7))
    # Once a fill leaves the undo window its dates must survive independently.
    # Undo can only remove newer entries, so no additional snapshot is needed.
    if len(state["journal"]) >= LIMIT:
        period = booked_period(state["journal"][0])
        if period:
            first, last = period
            changes["past_bookings"] = [
                *state.get("past_bookings", []), dict(start=str(first), end=str(last))
            ]
    entry = dict(
        summary=dict(day=state["sunday"], title=title, note=note), before=before
    )
    if note_en is not None and note_en != note:
        entry["summary"]["note_en"] = note_en
    return {
        **state,
        **changes,
        "revision": state["revision"] + 1,
        "journal": (state["journal"] + [entry])[-LIMIT:],
    }


def fill_options(info):
    """Preview consecutive periods with the same lot and pause rules as fill."""
    options = []
    meds = {r["name"]: r for r in info["rows"]}
    totals = {name: 0 for name in meds}
    duration = info["duration"]
    for i in range(info["boxes"]):
        start = date.fromisoformat(info["start"]) + timedelta(days=i * duration)
        end = str(start + timedelta(days=duration - 1))
        missing, amounts = [], {}
        for name, med in meds.items():
            if not med["slots"]:
                if med["review"]:
                    missing.append(name)
                continue
            slots = grid(med, start, duration) if i else med["upcoming"]
            need = sum(map(sum, slots))
            stock = int(med["qty"] * 4) - totals[name]
            totals[name] += need
            amounts[name] = dict(cost=need / 4, total=totals[name] / 4)
            if i:
                amounts[name]["slots"] = slots
            if med["review"] or (need and med["unset"]):
                missing.append(name)
            elif need:
                try:
                    meds[name] = consume(med, stock, need, end)
                except ValueError:
                    missing.append(name)
        options.append(dict(
            box=(info["box"] - 1 + i) % info["boxes"] + 1,
            start=str(start), end=end, amounts=amounts, missing=missing,
        ))
        if missing:
            break
    return options


def fill(state, start):
    info = preview(state)
    if info["rotation_conflict"]:
        raise ValueError(ROTATION_CONFLICT)
    if start != info["start"]:
        raise ValueError("Die angezeigte Woche ist nicht mehr aktuell.")
    if info["missing"]:
        raise ValueError("Vorrat oder Plan prüfen: " + ", ".join(info["missing"]))
    if not any(r["slots"] for r in info["rows"]):
        raise ValueError("Es gibt keinen festen Wochenplan.")
    meds, stock = dict(state["meds"]), dict(state["stock"])
    lines, lines_en = [], []
    for row in info["rows"]:
        if row["cost"]:
            name = row["name"]
            q = int(row["cost"] * 4)
            meds[name] = consume(meds[name], stock[name], q, info["end"])
            stock[name] -= q
            lines.append(f"{name} −{fmt(q)}")
            lines_en.append(f"{name} −{fmt_en(q)}")
    next_day = date.fromisoformat(state["sunday"]) + timedelta(days=info["duration"])
    status = (
        "teilweise gebucht" if any(g["pending"] for g in info["gaps"]) else "befüllt"
    )
    return commit(
        state,
        f"Box {state['box']} {status}",
        " · ".join(lines) or "Pause",
        note_en=" · ".join(lines_en) or "No units deducted",
        meds=meds,
        gaps=[{**g, "pending": False} for g in info["gaps"]],
        stock=stock,
        box=state["box"] % info["boxes"] + 1,
        sunday=next_day.isoformat(),
    )


def record_prepared(state, data, today):
    """Confirm an outside-stock count. Only the next open period moves the rotation."""
    info = preview(state, today)
    period = next((p for p in info["periods"] if p["start"] == data["week"]), None)
    if info["rotation_conflict"]:
        raise ValueError(ROTATION_CONFLICT)
    if not period or period["booked"]:
        raise ValueError("Die angezeigte Woche ist nicht mehr aktuell.")
    if not any(r["slots"] for r in info["rows"]):
        raise ValueError("Es gibt keinen festen Wochenplan.")
    if any(
        first <= iso(period["end"]) and last >= iso(period["start"])
        for first, last in booked_periods(state)
    ):
        raise ValueError(ROTATION_CONFLICT)
    changes = {}
    if period["start"] == info["start"]:
        changes.update(
            gaps=[{**g, "pending": False} for g in info["gaps"]],
            box=state["box"] % info["boxes"] + 1,
            sunday=str(iso(info["sunday"]) + timedelta(days=info["duration"])),
        )
    dates = f"{period['start']} – {period['end']}"
    note = dates + " · Kein Bestandsabzug"
    note_en = dates + " · No stock deducted"
    if data.get("reset_lead") is not None:
        lead = bounded(data["reset_lead"], 0, 365)
        changes["meds"] = {
            name: {**med, "lead": lead} if med["lead"] == 21 and med["slots"] else med
            for name, med in state["meds"].items()
        }
        note += f" · Bestellvorlauf 21 → {lead} Tage"
        note_en += f" · Reorder lead 21 → {lead} days"
    result = commit(state, f"Box {period['box']} übernommen", note, note_en=note_en, **changes)
    result["journal"][-1]["summary"].update(
        prepared_start=period["start"], prepared_box=period["box"]
    )
    return result


def transaction(state, action, data, today):
    name = data["name"]
    qty = require(state, name)
    med = dict(state["meds"][name])

    def save(title, note, amount=qty):
        return commit(
            state,
            title + " · " + name,
            note,
            note_en=note.replace(",", "."),
            meds={**state["meds"], name: med},
            stock={**state["stock"], name: amount},
        )

    if action == "order":
        if med.get("order"):
            raise ValueError("Bestellung bereits offen.")
        due = iso(data["due"])
        if due < today:
            raise ValueError("Liefertermin liegt in der Vergangenheit.")
        q = quantity(data["amount"], maximum=1000000)
        med["order"] = dict(q=q, due=due.isoformat(), day=today.isoformat())
        return save("Bestellt", fmt(q) + " · " + due.isoformat())
    if action == "cancel_order":
        if not med.pop("order", None):
            raise ValueError("Keine offene Bestellung.")
        return save("Bestellung storniert", "")
    if action == "pause":
        a, b = data["start"], data["end"]
        if iso(a) > iso(b):
            raise ValueError("Ende vor Beginn.")
        med["pause"] = [a, b]
        return save("Pause", a + " – " + b)
    if action == "resume":
        med.pop("pause", None)
        return save("Pause beendet", "")
    if action == "withdraw":
        if (
            med["unset"]
            or (med["slots"] and not med["extra"])
            or paused(med, today.isoformat())
        ):
            raise ValueError("Bedarfsentnahme derzeit nicht möglich.")
        q = quantity(data["amount"])
        med = consume(med, qty, q, today.isoformat())
        return save("Entnahme", "−" + fmt(q), qty - q)
    if action == "discard":
        lots = list(med.get("lots", []))
        lot = lots.pop(bounded(data["index"], 0, len(lots) - 1))
        med["lots"] = lots
        return save(
            "Packung entfernt", lot["end"] + " · −" + fmt(lot["q"]), qty - lot["q"]
        )
    raise ValueError("Unbekannte Aktion.")


def require(state, name):
    if not isinstance(name, str) or name not in state["stock"]:
        raise ValueError("Unbekanntes Präparat.")
    return state["stock"][name]


def deliver(
    state: dict, name: str, amount: str, prior=None, expiry=None, against=True
) -> dict:
    old = require(state, name)
    med = state["meds"][name]
    if prior is not None:
        if not med["unset"]:
            raise ValueError("Der Bestand ist bereits bekannt.")
        old += quantity(prior, zero=True, maximum=1000000)
    unknown = med["unset"] and prior is None
    q = quantity(amount)
    if old + q > 4000000:
        raise ValueError("Bestandsgrenze überschritten.")
    med = {**med, "unset": unknown}
    if expiry:
        iso(expiry)
        lots = list(med.get("lots", []))
        if len(lots) >= 150:
            raise ValueError("Zu viele Packungen.")
        med["lots"] = lots + [dict(q=q, end=expiry)]
    title = "Lieferung"
    if against and med.get("order"):
        pending = med["order"]["q"] - q
        if pending <= 0:
            title = "Geliefert"
            med.pop("order")
        else:
            title = "Teillieferung"
            med["order"] = {**med["order"], "q": pending}
    total_en = "Initial stock unknown" if unknown else f"Stock {fmt_en(old + q)}"
    total = "Anfangsbestand offen" if unknown else f"Bestand {fmt(old + q)}"
    return commit(
        state,
        f"{title} · {name}",
        f"+{fmt(q)} Stück · {total}",
        note_en=f"+{fmt_en(q)} units · {total_en}",
        meds={**state["meds"], name: med},
        stock={**state["stock"], name: old + q},
    )


def text_field(value, limit, required=False):
    if not isinstance(value, str) or not value.isprintable() or len(value) > limit:
        raise ValueError("Text zu lang oder ungültig.")
    if required and not value.strip():
        raise ValueError("Bitte einen Namen eingeben.")
    return value.strip()


def save_med(state, data):
    old = data.get("original")
    name = text_field(data.get("name"), 60, True)
    strength = text_field(data.get("strength", ""), 30)
    form = text_field(data.get("form", "Tablette"), 30, True)
    ingredient = text_field(data.get("ingredient", ""), 80)
    note = text_field(data.get("note", ""), 400)
    since = text_field(data.get("since", ""), 10)
    months = data.get("months")
    review_date(since, months)
    extra = data.get("extra", False)
    if type(extra) is not bool:
        raise ValueError("Ungültige Bedarfsangabe.")
    pack = data.get("pack")
    lead = data.get("lead")
    slots = data.get("slots")
    if pack is not None and not (type(pack) is int and 1 <= pack <= 10000):
        raise ValueError("Packungsgröße muss eine ganze Zahl von 1 bis 10.000 sein.")
    if type(lead) is not int or not 0 <= lead <= 365:
        raise ValueError("Der Vorlauf muss zwischen 0 und 365 Tagen liegen.")
    if "slots" not in data:
        raise ValueError("Bitte einen Plan oder Bedarf angeben.")
    if slots is not None:
        if not (
            isinstance(slots, list)
            and len(slots) == 7
            and all(
                isinstance(day, list)
                and len(day) == 4
                and all(type(q) is int and 0 <= q <= 400 for q in day)
                for day in slots
            )
            and any(map(sum, slots))
        ):
            raise ValueError(
                "Bitte einen gültigen Wochenplan mit mindestens einer Menge eingeben."
            )
    meds, stock = dict(state["meds"]), dict(state["stock"])
    if old is not None:
        qty = require(state, old)
        unset = meds[old]["unset"] and data.get("amount") in (None, "")
        if meds[old]["unset"] and not unset:
            qty = quantity(data["amount"], zero=True, maximum=1000000)
        del meds[old], stock[old]
    else:
        unset = data.get("amount") in (None, "")
        qty = 0 if unset else quantity(data["amount"], zero=True, maximum=1000000)
    if any(n.casefold() == name.casefold() for n in meds):
        raise ValueError("Name bereits vorhanden. Bitte eindeutig benennen.")
    meds[name] = dict(
        strength=strength,
        pack=pack,
        lead=lead,
        slots=slots,
        ingredient=ingredient,
        form=form,
        note=note,
        extra=extra and slots is not None,
        review=False,
        unset=unset,
        months=months,
        since=since,
    )
    if old is not None:
        prev = state["meds"][old]
        meds[name].update(
            {k: prev[k] for k in ("lots", "order", "pause", "uid") if k in prev}
        )
        consume(meds[name], qty, 0, "")
    elif len(meds) > 100:
        raise ValueError("Maximal 100 Präparate.")
    stock[name] = qty
    if meds == state["meds"]:
        raise ValueError("Keine Änderungen vorgenommen.")
    week = f"{fmt(cost(meds[name]))} pro Woche" if slots else "Bei Bedarf"
    origin = f"Vorher {old} · " if old and old != name else ""
    origin_en = f"Previously {old} · " if origin else ""
    week_en = f"{fmt_en(cost(meds[name]))} per week" if slots else "As needed"
    stock_en = "Stock unknown" if unset else f"Stock {fmt_en(qty)}"
    return commit(
        state,
        ("Geändert" if old else "Angelegt") + f" · {name}",
        f"{origin}{week} · " + ("Bestand offen" if unset else f"Bestand {fmt(qty)}"),
        note_en=f"{origin_en}{week_en} · {stock_en}",
        meds=meds,
        stock=stock,
    )


def apply(state: dict, action: str, data: dict, today: date) -> dict:
    revision = state["revision"]
    if data.get("revision") != revision:
        raise ValueError("Daten inzwischen geändert. Bitte nochmals prüfen.")
    if action in ("gap", "resolve"):
        return box_issue(state, action, data, today)
    if action in ("delete_demo", "save_demo"):
        old = data.get("original") if action == "save_demo" else data.get("name")
        if (
            old
            and (action == "delete_demo" or old != data.get("name"))
            and any(g["name"] == old for g in state.get("gaps", []))
        ):
            raise ValueError(
                "Vor dem Löschen oder Umbenennen offene Boxhinweise bearbeiten."
            )
    if action in ("order", "cancel_order", "withdraw", "pause", "resume", "discard"):
        return transaction(state, action, data, today)
    if action == "rotation":
        day = iso(data["date"])
        boxes = bounded(data["boxes"], 1, 6)
        duration = bounded(data["weeks"], 1, 4) * 7
        box = bounded(data["box"], 1, boxes)
        check_rotation(state, day, boxes, duration)
        return commit(
            state,
            "Rotation",
            str(day),
            sunday=str(day),
            boxes=boxes,
            duration=duration,
            box=box,
        )
    if action == "reschedule":
        day = iso(data["date"])
        if (
            day.weekday() != 6
            or not 2000 <= day.year <= 2100
            or str(day) == state["sunday"]
        ):
            raise ValueError("Ungültiger Sonntag.")
        check_rotation(state, day, state.get("boxes", 2), state.get("duration", 7))
        return commit(state, "Befülltermin geändert", str(day), sunday=str(day))
    if action == "reset_demo":
        return {**initial(today), "revision": revision + 1}
    if action == "fill_demo":
        count = bounded(data.get("count", 1), 1, state.get("boxes", 2))
        # Each step produces a new snapshot. Persist only after the entire
        # selection succeeds, with one undoable history entry per box.
        start = iso(data["week"])
        for i in range(count):
            if i:
                start += timedelta(days=state.get("duration", 7))
            state = fill(state, str(start))
            state["journal"][-1]["summary"]["day"] = today.isoformat()
        return state
    if action == "prepared":
        return record_prepared(state, data, today)
    if action == "deliver_demo":
        return deliver(
            state,
            data["name"],
            data["amount"],
            data.get("prior"),
            data.get("expiry"),
            data.get("against", True),
        )
    if action == "accept_import":
        pending = [m for m in state["meds"].values() if m["review"]]
        if not pending or any(m["slots"] is not None and not cost(m) for m in pending):
            raise ValueError("Offene Tagesmengen bitte zuerst ergänzen.")
        meds = {k: {**m, "review": False} for k, m in state["meds"].items()}
        return commit(
            state,
            "Import übernommen",
            f"{len(pending)} Präparate",
            note_en=f"{len(pending)} items",
            meds=meds,
        )
    if action == "save_demo":
        return save_med(state, data)
    if action == "correct_demo":
        name = data["name"]
        old = require(state, name)
        new = quantity(data["amount"], zero=True, maximum=1000000)
        med = state["meds"][name]
        consume(med, new, 0, "")
        if old == new and not med["unset"]:
            raise ValueError("Der Bestand ist unverändert.")
        note = text_field(data.get("reason", ""), 100)
        before = "offen" if med["unset"] else fmt(old)
        before_en = "unknown" if med["unset"] else fmt_en(old)
        return commit(
            state,
            f"Korrektur · {name}",
            f"{before} → {fmt(new)}" + (" · " + note if note else ""),
            note_en=f"{before_en} → {fmt_en(new)}" + (" · " + note if note else ""),
            meds={**state["meds"], name: {**med, "unset": False}},
            stock={**state["stock"], name: new},
        )
    if action == "delete_demo":
        name = data["name"]
        qty = require(state, name)
        stock, meds = dict(state["stock"]), dict(state["meds"])
        del stock[name], meds[name]
        return commit(
            state,
            f"Gelöscht · {name}",
            f"Bestand {fmt(qty)} entfernt",
            note_en=f"Removed {fmt_en(qty)} from stock",
            meds=meds,
            stock=stock,
        )
    if action == "undo_demo":
        if not state["journal"]:
            raise ValueError("Keine rückgängig machbare Buchung vorhanden.")
        return {
            **state,
            "gaps": [],
            "boxes": 2,
            "duration": 7,
            **state["journal"][-1]["before"],
            "journal": state["journal"][:-1],
            "revision": revision + 1,
        }
    raise ValueError("Unbekannte Aktion.")


def import_profile(rows: list, today: date, *, default_form="Tablette") -> dict:
    """Import unconfirmed draft entries. No stock or plan is approved by import."""
    if not isinstance(rows, list) or not 1 <= len(rows) <= 100:
        raise ValueError("Erwartet werden 1 bis 100 Präparate.")
    state = {**initial(today), "stock": {}, "meds": {}}
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("Die Datei enthält ungültige Einträge.")
        item = {
            key: row[key]
            for key in (
                "name",
                "ingredient",
                "strength",
                "form",
                "note",
                "extra",
                "months",
                "since",
            )
            if key in row
        }
        item.setdefault("form", default_form)
        mode = row.get("mode")
        if mode not in ("fixed", "open", "prn"):
            raise ValueError("Unbekannte Planart.")
        slots = None
        if mode == "fixed":
            daily = row.get("daily")
            if not isinstance(daily, list) or len(daily) != 4:
                raise ValueError("Vier Tageszeiten erwartet.")
            slots = [
                [quantity(x, zero=True, maximum=100) for x in daily] for _ in range(7)
            ]
        new = save_med(state, {**item, "slots": slots, "amount": "0", "lead": LEAD_DAYS})
        med = new["meds"][item["name"].strip()]
        med.update(review=True, unset=True)
        if mode == "open":
            med["slots"] = [[0] * 4 for _ in range(7)]
        state = {**new, "journal": [], "revision": 0}
    return state


def box_issue(state, action, data, today):
    gaps = list(state.get("gaps", []))
    if action == "resolve":
        g = gaps.pop(bounded(data["index"], 0, len(gaps) - 1))
        title = "Hinweis erledigt"
        note = issue_text(g)
        note_en = issue_text(g, english=True)
        meds, stock = dict(state["meds"]), dict(state["stock"])
        if data.get("deduct") is True:
            if g["pending"] or not g["q"]:
                raise ValueError("Keine nachträgliche Buchung möglich.")
            name = g["name"]
            q = g["q"]
            old = require(state, name)
            if meds[name]["unset"] or meds[name]["review"]:
                raise ValueError("Vorrat oder Plan prüfen.")
            meds[name] = consume(meds[name], old, q, max(today.isoformat(), g["date"]))
            stock[name] -= q
            title = "Nachgelegt"
            note += " · −" + fmt(q)
            note_en += " · −" + fmt_en(q)
        return commit(state, title, note, note_en=note_en, gaps=gaps, meds=meds, stock=stock)
    # A legacy, single issue and a whole box selection share one validation path.
    items = data.get("items", [data])
    if not isinstance(items, list) or not 1 <= len(items) <= 100:
        raise ValueError("Bitte 1 bis 100 Hinweise auswählen.")
    info = preview(state, today)
    period = next((p for p in info["periods"] if p["start"] == data["start"]), None)
    if not period:
        raise ValueError("Box ist nicht mehr aktuell.")
    pending = period["start"] == info["start"]
    notes = []
    selected = set()
    for item in items:
        if not isinstance(item, dict):
            raise ValueError("Ungültiger Hinweis.")
        g = validate_issue(
            dict(
                start=period["start"],
                end=period["end"],
                box=period["box"],
                pending=pending,
                date=item.get("date", ""),
                name=item.get("name", ""),
                note=item.get("note", ""),
                q=quantity(item["amount"], maximum=100) if item.get("amount") else 0,
                slot=item.get("slot", -1),
            )
        )
        if g["name"]:
            require(state, g["name"])
        if g["q"]:
            name, slot, day = g["name"], g["slot"], iso(g["date"])
            key = (name, slot, day)
            if key in selected:
                raise ValueError("Termin doppelt ausgewählt.")
            selected.add(key)
            med = state["meds"][name]
            planned = grid(med, day, 1)[0][slot] if med["slots"] else 0
            same = [
                i
                for i, prev in enumerate(gaps)
                if prev["q"]
                and all(
                    prev[k] == g[k]
                    for k in ("start", "box", "date", "name", "slot")
                )
            ]
            already = sum(gaps[i]["q"] for i in same)
            if med["review"] or already + g["q"] > planned:
                raise ValueError("Fehlmenge ist für diesen Termin nicht eingeplant.")
            # Increasing an existing shortage is one issue. Keep its original note.
            merge = next((i for i in same if gaps[i]["pending"] == pending), None)
            if merge is not None and "items" in data and not g["note"]:
                i = merge
                gaps[i] = {**gaps[i], "q": gaps[i]["q"] + g["q"]}
                notes.append(g)
                continue
        if g in gaps:
            raise ValueError("Hinweis bereits vorhanden.")
        gaps.append(g)
        notes.append(g)
    if len(gaps) > 100:
        raise ValueError("Maximal 100 offene Hinweise.")
    summary = " · ".join(issue_text(g) for g in notes)
    summary_en = " · ".join(issue_text(g, english=True) for g in notes)
    if max(len(summary), len(summary_en)) > 15000:
        label = f"Box {period['box']} · {period['start']} · {len(notes)}"
        summary, summary_en = label + " Hinweise", label + " issues"
    result = commit(state, "Unvollständig", summary, note_en=summary_en, gaps=gaps)
    preview(result, today)
    return result


def issue_text(g, *, english=False):
    times = (
        ("morning", "noon", "evening", "night")
        if english
        else ("morgens", "mittags", "abends", "nachts")
    )
    amount = fmt_en if english else fmt
    return " · ".join(
        filter(
            None,
            [
                f"Box {g['box']}",
                g["date"] or g["start"],
                g["name"],
                times[g["slot"]] if g["slot"] >= 0 else "",
                amount(g["q"]) if g["q"] else "",
                g["note"],
            ],
        )
    )


def validate_issue(g):
    first, last = iso(g["start"]), iso(g["end"])
    if (last - first).days not in (6, 13, 20, 27) or type(g["pending"]) != bool:
        raise ValueError("Ungültige Box.")
    bounded(g["box"], 1, 6)
    bounded(g["slot"], -1, 3)
    bounded(g["q"], 0, 400)
    if not isinstance(g["date"], str) or (
        g["date"] and not first <= iso(g["date"]) <= last
    ):
        raise ValueError("Tag außerhalb der Box.")
    text_field(g["note"], 200)
    text_field(g["name"], 60)
    if g["q"] and not (g["date"] and g["name"] and g["slot"] >= 0):
        raise ValueError("Bei fehlender Menge Tag, Präparat und Tageszeit wählen.")
    return {
        k: g[k]
        for k in ("start", "end", "box", "pending", "date", "name", "note", "q", "slot")
    }
