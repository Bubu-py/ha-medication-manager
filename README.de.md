# Medication Manager für Home Assistant

**1.0.0** · [English](README.md) · [Installation](#installation) · [Unvollständige Boxen](#unvollständige-boxen) · [Datenschutz](PRIVACY.de.md) · [Versionshinweise](RELEASE.md)

Lokale Verwaltung von Wochenboxen, Medikamentenplänen und Beständen. Die Integration dokumentiert deine Eingaben. Sie prüft keine Verordnung und bestätigt keine Einnahme. Mit den Beispieldaten kannst du die Integration ausprobieren.

![Beispielplan mit zwei Wochenboxen, aktuellem Vorrat und anstehenden Nachbestellungen](docs/screenshots/overview-de.png)

## Installation

Medication Manager läuft in deinem vorhandenen Home Assistant ab Version 2026.2.0. Das Panel und beide Dashboard-Karten sind bereits enthalten. Du brauchst keinen zusätzlichen Dienst. Erstelle vor der Installation und vor Updates ein Backup von Home Assistant.

### Marketplace und HACS

[Medication Manager in Home Assistant öffnen](https://my.home-assistant.io/redirect/hacs_repository/?owner=Bubu-py&repository=ha-medication-manager&category=integration). Füge das benutzerdefinierte Repository hinzu, wenn du dazu aufgefordert wirst, und installiere die Integration.

Ab Home Assistant 2026.11 kannst du die unten stehende Adresse auch unter **Einstellungen → Marketplace → Über Link hinzufügen** eintragen. Bei älteren Versionen mit HACS gehst du so vor.

1. Öffne in HACS **⋮ → Benutzerdefinierte Repositories**.
2. Trage `https://github.com/Bubu-py/ha-medication-manager` ein, wähle **Integration** und klicke auf **Hinzufügen**.
3. Öffne **Medication Manager** in HACS und wähle **Herunterladen**.
4. Starte Home Assistant neu.

### Manuelle Installation

1. Lade unter [GitHub Releases](https://github.com/Bubu-py/ha-medication-manager/releases) für `1.0.0` die Datei **Source code (zip)** herunter und entpacke sie.
2. Kopiere nur den Ordner [medication_manager](custom_components/medication_manager) nach `custom_components` im Konfigurationsverzeichnis von Home Assistant. Prüfe, ob die Datei `/config/custom_components/medication_manager/manifest.json` vorhanden ist.
3. Starte Home Assistant neu.

### Erste Einrichtung

Suche unter **Einstellungen → Geräte & Dienste → Integration hinzufügen** nach **Medication Manager**. Öffne **Medikamente** in der Seitenleiste. Unter **Neuer Plan → Beispieldaten** kannst du die Funktionen ausprobieren.

### Updates

Aktualisiere die Integration unter **Einstellungen → Updates** oder in HACS. Ersetze bei manueller Installation den Ordner `medication_manager`. Starte Home Assistant neu und lade die Seite im Browser neu. Bestehende Pläne werden automatisch geladen. Bestände und individuelle Vorlaufzeiten bleiben beim Update erhalten. Prüfe vor der nächsten Buchung die Rotation.

## Sprache

Das Panel und beide Dashboard-Karten folgen deiner Home-Assistant-Sprache. Unter **Einstellungen → Anzeigesprache** kannst du **Deutsch**, **English** oder **Wie Home Assistant** wählen. Die Auswahl gilt für dein Benutzerkonto in diesem Browser. Wenn die Home-Assistant-Sprache nicht unterstützt wird, erscheint die Oberfläche auf Englisch. Der Eintrag in der Seitenleiste richtet sich nach der Systemsprache von Home Assistant.

**Einstellungen → Benachrichtigungen → Meldungssprache** gilt für alle Empfänger eines Plans. Bei neuen Plänen wird die aktuelle Anzeigesprache voreingestellt. Beim Wiederherstellen bleibt die im Backup gewählte Meldungssprache erhalten. Namen und eigene Notizen bleiben in der Originalsprache.

## Die erste Woche

1. **Neuer Plan** öffnet die Auswahl für einen leeren Plan, fiktive Beispiele, Planimport oder Backup. **Einstellungen → Person und Plan** ordnet Name, optionales lokales Profilbild, Startplan, Sortierung und Bestellvorlauf zu. Jeder Plan besitzt einen eigenen Bestand und Verlauf.
2. **Boxen und Befülltag** legt ein bis sechs Boxen fest. Eine Box deckt ein bis vier ganze Wochen ab. Das gewählte Datum ist der Tag der Vorbereitung. Die nächste Box beginnt am Folgetag zuzüglich der Zeit, die die anderen Boxen bereits abdecken. Prüfe deshalb immer den angezeigten Beginn. Bei einer Box und Befüllung am Sonntag beginnt sie am Montag. Bei zwei Wochenboxen beginnt die zweite am Montag der übernächsten Woche. Die vorherigen Zeiträume werden als ungebucht angezeigt, bis eine Buchung vorliegt.
3. **Medikamente → Neu** erfasst Präparat, Form, Stärke, Stück je Packung, Vorlauf und Wochenschema in Viertelstücken. Die Reihenfolge ist morgens, mittags, abends und nachts. Montag kann auf alle Tage übertragen werden. Die Monatsprüfung unter Hinweise verändert keine Mengen. Importierte Entwürfe mit der Vorlage vergleichen und einzeln oder gesammelt übernehmen.
4. **Vorrat** enthält Bestellungen, Lieferungen, manuelle Entnahmen bei Bedarf und Pausen. Die Menge bezieht sich auf den Vorrat außerhalb der Boxen. Ein leerer Anfangsbestand bleibt unbekannt. Bei einer Lieferung meint der Anfangsbestand den Vorrat vor der allerersten Lieferung. Bei einer Korrektur ist der aktuelle Gesamtbestand einschließlich der Lieferungen gefragt.
5. Unter **Übersicht → Boxen vorbereiten** kannst du eine oder mehrere aufeinanderfolgende Boxen vorab buchen. Prüfe die Zeiträume und den Gesamtabzug. Beim Bestätigen sinkt der Vorrat sofort um die angezeigten Mengen. Fehlt bei einer Box gültiger Vorrat, wird keine der ausgewählten Boxen gebucht. Unter **Verlauf** kannst du die Boxen einzeln in umgekehrter Reihenfolge zurücknehmen.

**Einstieg mit bereits gefüllten Boxen** – Bestehende Pläne werden beim Update automatisch geladen. Wenn die nächste angezeigte Box schon vorbereitet ist und du nur den Rest außerhalb der Boxen gezählt hast, wähle für genau diesen Zeitraum **Ohne Abzug übernehmen**. Kontrolliere das Datum und den Vorlauf vor dem Bestätigen. Bei der nächsten offenen Box rückt der Termin um eine Box weiter. Steht die Box bereits vor dem nächsten zu befüllenden Zeitraum, öffne ihre Kachel und bestätige sie dort ohne Abzug. Dann bleibt der nächste Termin unverändert. Offene Hinweise bleiben erhalten. Eine abgelaufene Frist löst keine automatische Buchung aus.

**Bestellerinnerung** – Für neue Pläne sind 14 Tage voreingestellt. Entscheidend ist der Vorlauf am einzelnen Präparat. Das Datum unter „Nachbestellen“ bezeichnet die erste Befüllung, für die der Vorrat nicht mehr vollständig reicht. Öffne das Präparat, um den Erinnerungstag und den Beginn der betroffenen Box zu sehen.

## Unvollständige Boxen

1. Tippe in der **Übersicht** auf eine Box und wähle den Tag. Bei längeren Boxen wechselst du oben zwischen den Wochen. Die erste Woche beginnt am ersten Tag der Box.
2. Unter der jeweiligen Tageszeit stehen nur die für diesen Tag fest eingeplanten Präparate. Pausen, Entwürfe und reine Bedarfspräparate fallen weg. **−** markiert die noch offene Menge als fehlend. Bei Bedarf trägst du eine Teilmenge in Viertelschritten ein. **+** nimmt die aktuelle Auswahl zurück.
3. Wechsle zu weiteren Tagen. Die Zahl am Tag zeigt die Hinweise an. Über **Hinweis ohne Fehlmenge hinzufügen** kannst du auch nur die gesamte Box als unvollständig markieren.
4. **Speichern** übernimmt die gesamte Auswahl auf einmal. Im Verlauf kannst du sie in einem Schritt rückgängig machen. Gespeicherte Hinweise lassen sich einzeln öffnen und erledigen. Sie bleiben nach dem Boxwechsel sichtbar.

<img src="docs/screenshots/box-de.png" width="510" alt="Zweiwochenbox mit fehlenden Präparaten am Montag und Dienstag sowie den geplanten Mengen für morgens und abends">

Im Beispielplan ist für Alpha jeden Morgen ein Stück eingetragen. Markiere am Montag und Dienstag jeweils Alpha mit **−**. Bei einer Wochenbox werden beim anschließenden Buchen fünf Stück abgezogen. Wenn du später ein Stück nachlegst, öffne den betreffenden Hinweis und wähle beim Erledigen „Jetzt vom Vorrat abziehen“.

- Ohne Menge ist der Eintrag eine Notiz. Die geplante Abrechnung bleibt unverändert.
- Vor der Buchung vermindert eine konkrete Fehlmenge die angezeigten Tagesmengen. Der Bedarf für die Reichweitenwarnung bleibt am vollständigen Plan orientiert. Entfernen eines Hinweises vor der Buchung stellt die vorgesehene Menge wieder her.
- Nach einer Buchung ändert ein neuer Hinweis den bereits gebuchten Bestand nicht rückwirkend. Wurde zuvor zu viel abgezogen, über Verlauf rückgängig machen oder den tatsächlich gezählten Vorrat korrigieren. Beim Schließen eines Hinweises ist der zusätzliche Abzug optional und standardmäßig aus.
- Prüfe bei Änderungen der Rotation oder einer Pause bereits vorbereitete Boxen separat. Bereits befüllte Boxen bleiben unverändert. Offene Hinweise für die als Nächstes zu buchende Box müssen vor einer Verschiebung geklärt werden.

## Pläne löschen

Als Administrator öffnest du den aktiven Plan und wählst **Einstellungen → Plan löschen**. Bei archivierten Plänen findest du **Löschen** direkt neben **Wiederherstellen**. Gib den genauen Plannamen ein und bestätige mit **Endgültig löschen**.

Das entfernt den Plan mit Bestand, Verlauf, Freigaben und Erinnerungen aus dem aktuellen Speicher. Ein Rückgängigmachen über den Verlauf ist ausgeschlossen. Exporte, ältere Speicher, HA-Backups und Recorder-Daten bleiben erhalten. Bei Bedarf vorher ein Backup exportieren. Nach dem Löschen des Startplans öffnet sich der nächste aktive Plan. Ohne aktive Pläne erscheint die Startseite mit dem Archiv.

## Vorrat und Bestellungen

Ein Präparat unter **Vorrat** öffnen, „Als bestellt markieren“ wählen und Stückzahl sowie Prüftermin eintragen. Bestellungen erhöhen den Vorrat erst bei Lieferung. Eine Teillieferung lässt die Restmenge offen. Nach dem Prüftermin erscheint sie als überfällig. Der Verlauf dokumentiert die Lieferung. Eine Bestellung kann storniert werden.

Datierte Lieferungen bilden getrennte Posten. Wenn eine Packung eine andere Haltbarkeit hat, separat buchen. Bei einer Box verwendet die App zunächst den frühesten Posten, der bis einschließlich zum letzten Tag des gesamten Zeitraums ausreicht. Das ist eine konservative Rechenregel. Undatierte Mengen werden danach berücksichtigt. Verfall in den nächsten 30 Tagen sowie abgelaufene Posten erscheinen als Hinweise. Das Entfernen eines Postens verringert den Vorrat um die verbliebene Menge. Eine reine Bestandskorrektur kann die Summe der datierten Mengen nicht unterschreiten.

Bedarfsentnahmen sind nur bei bekanntem Bestand und entsprechend gekennzeichneten Einträgen möglich. Eine Pause umfasst beide gewählten Grenztage. Feste Mengen pausieren nur innerhalb dieses Zeitraums, der Wochenplan bleibt gespeichert.

## Freigaben, Meldungen und Automationen

**Einstellungen → Zugriff und Sensoren** unterscheidet pro Plan Lesen und Bearbeiten. Alle HA-Administratoren können alle Pläne einschließlich Archiv verwalten. Nur sie vergeben Rechte, ändern Meldungsziele und exportieren Daten. Beim Archivieren werden Freigaben, Sensoren und Benachrichtigungen abgeschaltet.

**Benachrichtigungen** werden bei neuen Plänen erst nach Auswahl eines Ziels und Speichern aktiv. Zur Wahl stehen die HA-Glocke und registrierte `notify.mobile_app_*`-Dienste. Eine Testnachricht geht sofort an das gewählte Ziel. Ab der eingestellten Ortszeit wird bei offenen Aufgaben eine Sammelmeldung pro Tag, Plan und Ziel angestrebt. Das umfasst Vorrat, Liefertermine, Verfall, Prüftermine und fällige oder unvollständige Boxen. Meldungen enthalten keine Präparate- oder Personennamen. Keine Einnahmealarme und keine garantierte Zustellung.

**Sensoren** sind freiwillig. Suche nach „Medication“ und den ersten acht Zeichen der Plan-ID bzw. des Präparatecodes in den Entitäten. Die Endungen `reorder`, `missing`, `incomplete` und `next` stehen für Nachbestellungen einschließlich überfälliger Lieferungen, offene Prüfungen der Befüllung, unvollständige Zeiträume und nächsten Befülltag. `stock` und `fills` zeigen Stück und volle Befüllungen pro Präparat. Unbekannte Mengen bleiben unbekannt. Altwerte können in HA gespeichert bleiben. Bei aktivierten Sensoren löst eine Planänderung auch das Ereignis `medication_manager_changed` aus.

```yaml
alias: Boxänderung anzeigen
triggers:
  - trigger: event
    event_type: medication_manager_changed
    event_data:
      plan: "PLAN_ID_AUS_EINSTELLUNGEN"
      action: gap
actions:
  - action: persistent_notification.create
    data:
      title: "Wochenbox"
      message: "Es gibt einen neuen Hinweis."
```

**Dashboard-Karten** werden automatisch registriert. Nach einem Neuladen im Dashboard als manuelle Karte hinzufügen. Beide Karten respektieren die Planfreigaben. Ohne `plan` gilt der verfügbare Startplan. Das Limit der Vorratskarte ist optional.

```yaml
type: custom:medication-summary-card
plan: "PLAN_ID_AUS_EINSTELLUNGEN"
```

```yaml
type: custom:medication-stock-card
plan: "PLAN_ID_AUS_EINSTELLUNGEN"
limit: 5
```

## Datenübertragung

**Backup exportieren** erzeugt pro Plan eine unverschlüsselte JSON-Datei mit Profil, Vorrat, Wochenplan, Pausen, Packungen, Bestellungen, offenen Boxhinweisen, gebuchten Zeiträumen und Verlauf. **Neuer Plan → Backup wiederherstellen** legt unter einem neuen Namen eine Kopie an. Benachrichtigungsziele, Freigaben und Sensoraktivierung werden nicht übertragen. Wiederherstellung nur aus vertrauenswürdigen Quellen. Prüfe die Kopie vor dem Archivieren des bisherigen Plans. Dateigrenze im Panel 12 MB. Größere Installationen zusätzlich über HA sichern.

Du kannst bis zu 100 Präparate ohne Bestand als Entwürfe im Format `medication-plan-v1` importieren.

```json
{"format":"medication-plan-v1","rows":[
  {"name":"Muster A","mode":"fixed","daily":[1,0,0,0]},
  {"name":"Muster B","mode":"prn"},
  {"name":"Muster C","mode":"open"}
]}
```

## Lizenz

Für Medication Manager gilt die [MIT-Lizenz](LICENSE). Für die eingebundene Lit-Laufzeit gilt weiterhin die [BSD-3-Clause-Lizenz](custom_components/medication_manager/LIT-LICENSE.txt).
