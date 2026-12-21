"""Plan access and reminder rules independent of the Home Assistant frontend."""

import re
from uuid import uuid4

from .model import LEAD_DAYS, apply, fill_options, import_profile, initial, preview, text_field, upgrade
from .transfer import photo, restore


def settings(name):
    return dict(
        name=name,
        lead=LEAD_DAYS,
        target="off",
        time="09:00",
        refill=True,
        appointments=True,
        boxes=False,
        sort="stock",
        person="",
        photo="",
        access={},
        sensors=False,
        language="de",
        others=[],
    )


def plan(name, state):
    return dict(settings=settings(name), state=state, archived=False, lastSent=None)


def migrate(personal, example):
    db = {"plans": {}, "default": "", "revision": 0}
    for key, name, source in [
        ("import", "Mein Plan", personal),
        ("demo", "Beispielplan", example),
    ]:
        if source is not None:
            db["plans"][key] = plan(name, upgrade(source))
            if not db["default"]:
                db["default"] = key
    return db


def validate_options(data, targets, previous):
    opts = settings(text_field(data.get("name"), 50, True))
    for k in ("refill", "appointments", "boxes"):
        if type(data.get(k)) is not bool:
            raise ValueError("Ungültige Auswahl.")
        opts[k] = data[k]
    if type(data.get("lead")) is not int or not 0 <= data["lead"] <= 365:
        raise ValueError("Vorlauf muss zwischen 0 und 365 Tagen liegen.")
    if data.get("sort") not in ("stock", "name"):
        raise ValueError("Unbekannte Sortierung.")
    if not re.fullmatch(r"(?:[01][0-9]|2[0-3]):[0-5][0-9]", str(data.get("time"))):
        raise ValueError("Ungültige Uhrzeit.")
    if data.get("target") not in ["off", *targets, previous]:
        raise ValueError("Benachrichtigungsziel ist nicht verfügbar.")
    if data["target"] != "off" and not any(
        opts[k] for k in ("refill", "boxes", "appointments")
    ):
        raise ValueError(
            "Wähle mindestens einen Anlass oder schalte Benachrichtigungen aus."
        )
    for key in ("lead", "target", "time", "sort"):
        opts[key] = data[key]
    opts["person"] = text_field(data.get("person", ""), 60)
    opts["photo"] = photo(data.get("photo", ""))
    opts["sensors"] = data.get("sensors") is True
    opts["language"] = "en" if data.get("language") == "en" else "de"
    access = data.get("access", {})
    if not isinstance(access, dict) or any(
        v not in ("read", "edit") or not re.fullmatch("[a-f0-9]{32}", k)
        for k, v in access.items()
    ):
        raise ValueError("Ungültige Berechtigungen.")
    opts["access"] = access
    others = data.get("others", [])
    if not isinstance(others, list) or any(t not in targets for t in others):
        raise ValueError("Unbekanntes Ziel.")
    opts["others"] = (
        [t for t in dict.fromkeys(others) if t != opts["target"]]
        if opts["target"] != "off"
        else []
    )
    return opts


def unique(db, name, exclude=None):
    if any(
        p["settings"]["name"].casefold() == name.casefold()
        for k, p in db["plans"].items()
        if k != exclude
    ):
        raise ValueError("Ein Plan mit diesem Namen existiert bereits.")


def change(db, key, op, args, today, targets):
    """Use one optimistic revision for all tabs. Only persist a fully validated result."""
    if args.get("version") != db["revision"]:
        raise ValueError(
            "In einem anderen Fenster wurde etwas geändert. Bitte neu öffnen."
        )
    plans = dict(db["plans"])
    default = db["default"]
    result = dict(plans=plans, default=default, revision=db["revision"] + 1)
    if op == "create":
        name = text_field(args.get("name"), 50, True)
        unique(db, name)
        mode = args.get("mode")
        if mode == "backup":
            state = restore(args["backup"], today)
        elif mode == "import":
            form = "Tablet" if args.get("ui_language") == "en" else "Tablette"
            state = import_profile(args.get("rows"), today, default_form=form)
        elif mode == "blank":
            state = {**initial(today), "stock": {}, "meds": {}}
        elif mode == "example":
            state = initial(today)
        else:
            raise ValueError("Unbekannte Vorlage.")
        key = uuid4().hex
        plans[key] = plan(name, state)
        if args.get("ui_language") == "en":
            plans[key]["settings"]["language"] = "en"
            if mode == "example":
                for med in state["meds"].values():
                    med["form"] = "Tablet"
        if mode == "backup":
            profile = args["backup"].get("profile", {})
            prefs = plans[key]["settings"]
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
            ):
                if k in profile:
                    prefs[k] = profile[k]
            plans[key]["settings"] = validate_options(prefs, targets, "off")
        if not default:
            result["default"] = key
        return result, key
    if key not in plans:
        raise ValueError("Plan nicht gefunden.")
    entry = dict(plans[key])
    plans[key] = entry
    if op == "delete_plan":
        if args.get("confirm") != entry["settings"]["name"]:
            raise ValueError("Zur Bestätigung den genauen Plannamen eingeben.")
        del plans[key]
        if default == key:
            result["default"] = next(
                (k for k, p in plans.items() if not p["archived"]), ""
            )
        return result, result["default"]
    if op == "restore":
        entry["archived"] = False
        if not default:
            result["default"] = key
    elif entry["archived"]:
        raise ValueError("Bitte den Plan zunächst aus dem Archiv holen.")
    elif op == "archive":
        entry["archived"] = True
        entry["settings"] = {
            **entry["settings"],
            "target": "off",
            "others": [],
            "access": {},
            "sensors": False,
        }
        if default == key:
            result["default"] = next(
                (k for k, p in plans.items() if not p["archived"]), ""
            )
        key = result["default"]
    elif op == "settings":
        opts = validate_options(args, targets, entry["settings"]["target"])
        unique(db, opts["name"], key)
        entry["settings"] = opts
        if args.get("default") is True:
            result["default"] = key
    elif op in (
        "deliver_demo",
        "correct_demo",
        "fill_demo",
        "prepared",
        "save_demo",
        "undo_demo",
        "delete_demo",
        "accept_import",
        "reschedule",
        "rotation",
        "order",
        "cancel_order",
        "withdraw",
        "pause",
        "resume",
        "discard",
        "gap",
        "resolve",
    ):
        before = entry["state"]
        new_state = apply(before, op, args, today)
        preview(new_state, today)
        if op != "undo_demo":
            new_state["journal"][-1]["summary"]["day"] = today.isoformat()
        entry["state"] = new_state
    else:
        raise ValueError("Unbekannte Aktion.")
    return result, key


def view(db, key, today, targets):
    plans = db["plans"]
    if key not in plans or plans[key]["archived"]:
        key = db["default"]
    directory = [
        dict(
            id=k,
            name=p["settings"]["name"],
            archived=p["archived"],
            count=len(p["state"]["meds"]),
        )
        for k, p in plans.items()
    ]
    active = plans.get(key)
    state = active["state"] if active else {**initial(today), "stock": {}, "meds": {}}
    options = active["settings"] if active else settings("")
    stock = preview(state, today)
    return dict(
        **stock,
        fill_options=fill_options(stock),
        today=today.isoformat(),
        plans=directory,
        id=key,
        default=db["default"],
        version=db["revision"],
        options=options,
        targets=targets,
        lastSent=active["lastSent"] if active else None,
    )


def reminder(entry, now):
    """One anonymous summary per enabled plan per local calendar day."""
    opts = entry["settings"]
    today = now.date()
    if (
        entry["archived"]
        or opts["target"] == "off"
        or entry["lastSent"] == today.isoformat()
        or now.strftime("%H:%M") < opts["time"]
    ):
        return None
    state = entry["state"]
    info = preview(state, today)
    lines = []
    if opts["refill"] and any(
        r["deadline"] and not r.get("order") for r in info["rows"]
    ):
        lines.append("Vorrat nachbestellen")
    if opts["refill"] and any(r["late"] for r in info["rows"]):
        lines.append("Lieferung überfällig")
    if opts["refill"] and any(r["expiry"] for r in info["rows"]):
        lines.append("Verfallsdatum prüfen")
    if opts["appointments"] and any(
        r["due"] and r["due"] <= today.isoformat() for r in info["rows"]
    ):
        lines.append("Prüftermin fällig")
    if opts["boxes"] and info["gaps"]:
        lines.append("Box unvollständig")
    if (
        opts["boxes"]
        and info["sunday"] <= today.isoformat()
        and any(r["cost"] for r in info["rows"])
    ):
        lines.append("Wochenbox prüfen")
    if opts.get("language") == "en":
        words = {
            "Box unvollständig": "Incomplete box",
            "Vorrat nachbestellen": "Reorder stock",
            "Lieferung überfällig": "Delivery overdue",
            "Verfallsdatum prüfen": "Check expiry dates",
            "Prüftermin fällig": "Review due",
            "Wochenbox prüfen": "Check box",
        }
        lines = [words[x] for x in lines]
    return " · ".join(lines) if lines else None


def normalize(db):
    for entry in db["plans"].values():
        entry["settings"] = {**settings(""), **entry["settings"]}
        for med in entry["state"]["meds"].values():
            if "uid" not in med:
                med["uid"] = uuid4().hex
    return db


def role(entry, user):
    if user.is_admin:
        return "admin"
    if not entry or entry["archived"]:
        return None
    return entry["settings"]["access"].get(user.id)


def allowed(db, key, user, op):
    if user.is_admin:
        return True
    return op == "read" or (
        role(db["plans"].get(key), user) == "edit"
        and op
        in (
            "deliver_demo",
            "correct_demo",
            "fill_demo",
            "prepared",
            "save_demo",
            "undo_demo",
            "delete_demo",
            "accept_import",
            "rotation",
            "order",
            "cancel_order",
            "withdraw",
            "pause",
            "resume",
            "discard",
            "gap",
            "resolve",
        )
    )


def scoped(db, key, user, today, targets):
    visible = {k: v for k, v in db["plans"].items() if role(v, user)}
    first = db["default"]
    if first not in visible or visible[first]["archived"]:
        first = next((k for k, p in visible.items() if not p["archived"]), "")
    result = view(
        {**db, "plans": visible, "default": first},
        key,
        today,
        targets if user.is_admin else [],
    )
    result["role"] = role(visible.get(result["id"]), user)
    if not user.is_admin:
        result["options"] = {
            k: v
            for k, v in result["options"].items()
            if k in ("name", "sort", "person", "photo", "lead")
        }
        result["lastSent"] = None
    return result
