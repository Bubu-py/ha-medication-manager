"""Language selection must not translate or change user-entered content."""

import ast
from datetime import date, datetime
import json
from pathlib import Path

import pytest

from custom_components.medication_manager import messages
from custom_components.medication_manager.model import apply, initial, preview
from custom_components.medication_manager.plans import change, migrate, reminder
from custom_components.medication_manager.transfer import portable, restore

ROOT = Path(messages.__file__).parent
DAY = date(2026, 12, 20)


def test_config_translations_have_matching_keys():
    def keys(obj):
        return {key: keys(val) for key, val in obj.items()} if isinstance(obj, dict) else None

    english = json.loads((ROOT / "translations/en.json").read_text())
    german = json.loads((ROOT / "translations/de.json").read_text())
    assert json.loads((ROOT / "strings.json").read_text()) == english
    assert keys(english) == keys(german)
    assert english != german


def test_all_static_validation_errors_have_an_english_translation():
    for path in ROOT.glob("*.py"):
        for node in ast.walk(ast.parse(path.read_text())):
            if isinstance(node, ast.Raise) and isinstance(node.exc, ast.Call):
                message = node.exc.args[0]
                if isinstance(message, ast.Constant):
                    assert message.value in messages.EN, (path, message.value)


@pytest.mark.parametrize("original,english", [
    ("Zu wenig gültiger Vorrat.", "Not enough unexpired stock."),
    ("Bitte eine Menge von 0,25 bis 100 in Viertelschritten eingeben.",
     "Enter a quantity from 0.25 to 100 in quarter units."),
    ("Wert außerhalb des Bereichs -1–3.", "Enter a value between -1 and 3."),
    ("Vorrat oder Plan prüfen: Präparat X", "Check stock or schedule: Präparat X"),
])
def test_localized_errors(original, english):
    assert messages.error_message(original, "en") == english
    assert messages.error_message(original, "de") == original


def test_notification_language_and_forms_are_plan_specific():
    db = migrate(None, None)
    args = dict(name="Plan A", version=0, mode="example", ui_language="en")
    db, key = change(db, "", "create", args, DAY, [])
    entry = db["plans"][key]
    assert entry["state"]["meds"]["Alpha"]["form"] == "Tablet"
    entry["settings"]["target"] = "ha"
    assert "Reorder stock" in reminder(entry, datetime(2026, 12, 20, 12))
    args.update(name="Plan B", version=1, mode="backup", ui_language="de", backup=portable(entry))
    db, key = change(db, "", "create", args, DAY, [])
    assert db["plans"][key]["settings"]["language"] == "en"
    args = dict(name="Plan C", version=2, mode="import", ui_language="en",
                rows=[dict(name="A", mode="prn"), dict(name="B", mode="prn", form="Kapsel")])
    db, key = change(db, "", "create", args, DAY, [])
    meds = db["plans"][key]["state"]["meds"]
    assert meds["A"]["form"] == "Tablet"
    assert meds["B"]["form"] == "Kapsel"


def test_history_preserves_original_notes_and_old_backups():
    raw = "morgens · Bestand 1,5"
    state = apply(initial(DAY), "gap", dict(
        revision=0, start="2026-12-28", date="2026-12-28",
        name="Alpha", amount="0.5", slot=0, note=raw,
    ), DAY)
    entry = preview(state)["entries"][0]
    assert entry["note"].endswith("morgens · 0,5 · " + raw)
    assert entry["note_en"].endswith("morning · 0.5 · " + raw)
    doc = json.loads(json.dumps(portable(migrate(state, None)["plans"]["import"])))
    assert preview(restore(doc, DAY))["entries"][0] == entry
    del doc["state"]["journal"][0]["summary"]["note_en"]
    assert preview(restore(doc, DAY))["entries"][0]["note"] == entry["note"]
