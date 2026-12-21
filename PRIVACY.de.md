# Datenschutz und Berechtigungen

[English](PRIVACY.md) · [Anleitung](README.de.md)

Die manuell gewählte Anzeigesprache wird im lokalen Browserspeicher unter der Home-Assistant-Benutzer-ID abgelegt. Diese Einstellung enthält keine Plandaten. **Wie Home Assistant** entfernt die Auswahl. Wenn der Browser die Speicherung blockiert, gilt die Auswahl nur für die aktuelle Sitzung.

## Datenwege

Die Integration speichert Namen, ein optionales Profilbild, Pläne, Mengen, Termine, Hinweise, Freigaben, Ziele und bis zu 50 frühere Zustände pro Plan lokal in `.storage/medication_manager.v1`. Nach dem Ausscheiden aus dem Verlauf bleiben Beginn und Ende gebuchter Zeiträume im Plan gespeichert, um doppelte Abzüge zu verhindern. Diese Daten sind auch im Planexport enthalten. Die Datei enthält sensible Daten im Klartext. Das Profilbild wird im Browser quadratisch zugeschnitten und als JPEG in den Plan übernommen. Die Integration benötigt keinen eigenen Cloud-Dienst und enthält keine Telemetrie. Die HA-Installation selbst und aktivierte Benachrichtigungsdienste haben eigene Datenwege.

| Rolle | Zugriff |
| --- | --- |
| HA-Administrator | Alle Pläne, Archiv, Profile, Export, Ziele, Rechte und Sensoren |
| Bearbeitung | Freigegebener Plan mit Bild, Verlauf, Bestand, Planänderungen, Löschen von Präparaten, Boxen, Rückgängig |
| Lesen | Freigegebener Plan einschließlich Bild und Verlauf, keine Buchungen |
| Keine Freigabe | Menüeintrag und leere Ansicht, keine Plandaten |

Das Backend prüft die Rolle bei jeder WebSocket-Anfrage. Bereits geladene Ansichten können bis zur Aktualisierung sichtbar bleiben. Rechteentzug löscht keine vorher angelegten Kopien. Auf gemeinsam genutzten Geräten nach der Nutzung abmelden. Das Panel aktualisiert bei sichtbarer Ansicht gewöhnlich nach 45 Sekunden, Karten nach einer Minute.

- Sensoren sind bei neuen Plänen aus. Nach Aktivierung können andere HA-Benutzer, Verlauf, Recorder und Automationen die Werte sehen. Trotz neutraler IDs können Menge, Zeitpunkt und Zusammenhang Rückschlüsse ermöglichen. Abschalten entfernt keine alten Recorder-Daten.
- Die HA-Glocke kann auch für andere Nutzer sichtbar sein. Die gewählten Mobilgeräte können Meldungen über externe Push-Dienste und den Sperrbildschirm anzeigen. Der Titel und die Aufgabenkategorien lassen erkennen, dass es um Medikamente geht. Die Meldung lässt Namen, Präparate und Dosierungen aus.
- Exportierte Dateien, Sicherungsordner, alte Speicher und HA-Backups privat aufbewahren. Nicht ins Repository einchecken. Bei einer Freigabe die Beispieldaten verwenden und Screenshots auf personenbezogene Angaben prüfen.
- Archivieren erhält Daten und deaktiviert Freigaben, Sensoren und Erinnerungen. Das Löschen eines Präparats ist im Verlauf rückgängig zu machen. Nur Administratoren können einen aktiven oder archivierten Plan nach Eingabe des Plannamens endgültig aus dem aktuellen Integrationsspeicher löschen. Das entfernt auch Profil, Bestand, Verlauf, Freigaben und Erinnerungen. Alte Speicher, Exporte, Backups, Entitätsregister, Recorder-Daten und bereits zugestellte Push-Nachrichten bleiben erhalten. Die Deinstallation löscht den Speicher nicht automatisch. Für eine vollständige Entfernung sämtliche betroffenen HA-Speicher, Exporte, Sicherungen und Verlaufsdaten separat berücksichtigen.
