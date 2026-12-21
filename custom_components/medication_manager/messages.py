"""Localize validation errors at the WebSocket boundary, never stored user data."""

import re

CONFLICT = "In einem anderen Fenster wurde etwas geändert. Bitte neu öffnen."
STALE = "Daten inzwischen geändert. Bitte nochmals prüfen."
INVALID = "Ungültige Eingabedaten."
EN = {
    CONFLICT: "This plan changed in another window. Please reopen it.",
    STALE: "The data has changed. Please check again.",
    INVALID: "Invalid input.",
    "Kein Zugriff.": "Access denied.",
    "Ziel nicht verfügbar.": "Destination unavailable.",
    "Kein aktiver Plan.": "No active plan.",
    "Test fehlgeschlagen.": "Test failed.",
    "Unbekannter Benutzer.": "Unknown user.",
    "Unbekannte Aktion.": "Unknown action.",
    "Unbekannter Altbestand. Demo-Daten bleiben unverändert.": "Unknown legacy stock. Example data was left unchanged.",
    "Prüfintervall zwischen 1 und 120 Monaten angeben.": "Set a review interval of 1 to 120 months.",
    "Bitte auch das Prüfintervall ergänzen.": "Enter the review interval as well.",
    "Ungültiges Datum.": "Invalid date.",
    "Packungsbestand prüfen.": "Check the stock in dated lots.",
    "Zu wenig gültiger Vorrat.": "Not enough unexpired stock.",
    "Zuerst offene Hinweise der nächsten Box bearbeiten.": "Resolve open issues for the next box first.",
    "Die angezeigte Woche ist nicht mehr aktuell.": "The displayed week is out of date.",
    "Dieser Zeitraum oder eine spätere Box ist schon vorbereitet. Bitte die Rotation prüfen.": "This period or a later box is already prepared. Check the rotation.",
    "Es gibt keinen festen Wochenplan.": "There is no fixed weekly schedule.",
    "Unbekanntes Präparat.": "Unknown medication.",
    "Bestandsgrenze überschritten.": "Stock limit exceeded.",
    "Text zu lang oder ungültig.": "Text is too long or contains invalid characters.",
    "Bitte einen Namen eingeben.": "Enter a name.",
    "Ungültige Bedarfsangabe.": "Invalid as-needed setting.",
    "Packungsgröße muss eine ganze Zahl von 1 bis 10.000 sein.": "Pack size must be a whole number from 1 to 10,000.",
    "Der Vorlauf muss zwischen 0 und 365 Tagen liegen.": "Lead time must be between 0 and 365 days.",
    "Bitte einen Plan oder Bedarf angeben.": "Specify a schedule or select as needed.",
    "Name bereits vorhanden. Bitte eindeutig benennen.": "This name is in use. Choose a unique name.",
    "Keine Änderungen vorgenommen.": "No changes made.",
    "Erwartet werden 1 bis 100 Präparate.": "Provide 1 to 100 medications.",
    "Bitte 1 bis 100 Hinweise auswählen.": "Select 1 to 100 issues.",
    "Box ist nicht mehr aktuell.": "The box is out of date.",
    "Maximal 100 offene Hinweise.": "Up to 100 open issues are allowed.",
    "Ungültige Box.": "Invalid box.",
    "Tag außerhalb der Box.": "The date is outside the box period.",
    "Bei fehlender Menge Tag, Präparat und Tageszeit wählen.": "Select a date, medication and time for the missing amount.",
    "Bestellung bereits offen.": "An order is already pending.",
    "Liefertermin liegt in der Vergangenheit.": "The delivery date is in the past.",
    "Keine offene Bestellung.": "No pending order.",
    "Ende vor Beginn.": "The end date precedes the start date.",
    "Bedarfsentnahme derzeit nicht möglich.": "As-needed withdrawal is currently unavailable.",
    "Der Bestand ist bereits bekannt.": "Stock is already known.",
    "Zu viele Packungen.": "Too many lots.",
    "Bitte einen gültigen Wochenplan mit mindestens einer Menge eingeben.": "Enter a valid weekly schedule with at least one quantity.",
    "Maximal 100 Präparate.": "Up to 100 medications are allowed.",
    "Vor dem Löschen oder Umbenennen offene Boxhinweise bearbeiten.": "Resolve open box issues before deleting or renaming this medication.",
    "Ungültiger Sonntag.": "Invalid Sunday.",
    "Offene Tagesmengen bitte zuerst ergänzen.": "Enter all missing daily quantities first.",
    "Der Bestand ist unverändert.": "The stock level is unchanged.",
    "Keine rückgängig machbare Buchung vorhanden.": "There is no entry to undo.",
    "Die Datei enthält ungültige Einträge.": "The file contains invalid entries.",
    "Unbekannte Planart.": "Unknown schedule type.",
    "Ungültiger Hinweis.": "Invalid issue.",
    "Hinweis bereits vorhanden.": "This issue already exists.",
    "Vier Tageszeiten erwartet.": "Four time slots are required.",
    "Keine nachträgliche Buchung möglich.": "This issue cannot be deducted from stock.",
    "Vorrat oder Plan prüfen.": "Check the stock or schedule.",
    "Termin doppelt ausgewählt.": "This time slot was selected twice.",
    "Fehlmenge ist für diesen Termin nicht eingeplant.": "The missing quantity is not scheduled for this time.",
    "Fehlmenge ist größer als die geplante Menge an diesem Termin.": "The missing quantity exceeds the amount scheduled for this time.",
    "Ungültiges Profilbild.": "Invalid profile photo.",
    "Ungültiger Zeitraum.": "Invalid period.",
    "Bestände prüfen.": "Check stock levels.",
    "Ungültiges Backup.": "Invalid backup.",
    "Ungültiger Name.": "Invalid name.",
    "Ungültiger Status.": "Invalid status.",
    "Doppelter Name.": "Duplicate name.",
    "Ungültige Pause.": "Invalid pause.",
    "Vorlauf muss zwischen 0 und 365 Tagen liegen.": "Lead time must be between 0 and 365 days.",
    "Unbekannte Sortierung.": "Unknown sort order.",
    "Ungültige Uhrzeit.": "Invalid time.",
    "Benachrichtigungsziel ist nicht verfügbar.": "The notification destination is unavailable.",
    "Wähle mindestens einen Anlass oder schalte Benachrichtigungen aus.": "Choose at least one category or turn off notifications.",
    "Ungültige Berechtigungen.": "Invalid permissions.",
    "Unbekanntes Ziel.": "Unknown destination.",
    "Ein Plan mit diesem Namen existiert bereits.": "A plan with this name already exists.",
    "Plan nicht gefunden.": "Plan not found.",
    "Ungültige Auswahl.": "Invalid selection.",
    "Zur Bestätigung den genauen Plannamen eingeben.": "Enter the exact plan name to confirm.",
    "Bitte den Plan zunächst aus dem Archiv holen.": "Restore the archived plan first.",
    "Unbekannte Vorlage.": "Unknown template.",
}


def error_message(message, language):
    if message in EN:
        return EN[message] if language == "en" else message
    prefix = "Vorrat oder Plan prüfen: "
    if message.startswith(prefix):
        return "Check stock or schedule: " + message[len(prefix):] if language == "en" else message
    amount = re.fullmatch(r"Bitte eine Menge von (0|0,25) bis (\d+) in Viertelschritten eingeben\.", message)
    if amount:
        low, high = amount.groups()
        return (f"Enter a quantity from {low.replace(',', '.')} to {high} in quarter units."
                if language == "en" else message)
    limits = re.fullmatch(r"Wert außerhalb des Bereichs (-?\d+)–(-?\d+)\.", message)
    if limits:
        return (f"Enter a value between {limits[1]} and {limits[2]}."
                if language == "en" else message)
    return EN[INVALID] if language == "en" else INVALID
