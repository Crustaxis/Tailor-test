# Tailor-test · Individuelle Tests

[![CI](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml/badge.svg)](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green.svg)](LICENSE)
[![good first issues](https://img.shields.io/github/issues/Crustaxis/Tailor-test/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Up For Grabs](https://img.shields.io/badge/up--for--grabs-listed-blue)](https://up-for-grabs.net/#/filters?names=Tailor-test)

<p align="center"><img src="docs/img/demo.gif" alt="Demo de Tailor-test: proyecto de ejemplo, examen y resultados" width="300"></p>

**▶ Jetzt ausprobieren: [crustaxis.github.io/Tailor-test](https://crustaxis.github.io/Tailor-test/)** – ohne Anmeldung, auf dem Smartphone oder am Computer.

**Tailor-test** ist eine kostenlose Open-Source-Web-App zur Vorbereitung auf Multiple-Choice-Prüfungen zu beliebigen Themen: sprachliches, numerisches und abstraktes Denken, Lehrpläne für den öffentlichen Dienst, Schulfächer, Zertifizierungen ... Installiere sie als App (PWA) auf deinem Smartphone und nutze sie offline. **Eine Anmeldung ist nicht nötig**: Deine Daten bleiben auf deinem Gerät.

> Organisiere Projekte und Themen, füge Fragen von Hand hinzu, importiere sie oder erzeuge sie mit einem KI-Chat. Absolviere zeitlich begrenzte Probeprüfungen mit eigener Bewertung. Die Daten bleiben auf deinem Gerät; eine Anmeldung ist nicht nötig.

> **Mitwirkende gesucht – Spanischkenntnisse sind nicht nötig.** Der Code ist auf Englisch (React 19 + TypeScript + Vite); Issues haben eine englische Zusammenfassung und PRs auf Englisch sind willkommen. Wähle ein [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue), kommentiere „I'll take it“, erstelle einen Fork und öffne einen PR. Die Prüfung erfolgt laut Maintainer innerhalb von 1–2 Tagen.

⭐ **Findest du das nützlich? Gib dem Repository einen Stern**: So können es mehr Menschen entdecken.

## Funktionen

![Screenshots: Start, Projekt, Prüfung und Ergebnisse](docs/img/capturas.png)

- **Projekte**: je eines für jede Prüfung oder jedes Auswahlverfahren, auf das du dich vorbereitest.
- **Themen** innerhalb eines Projekts, mit Lernmaterialien (Notizen, Lehrplan) und einem Fragenkatalog.
- **Multiple-Choice-Fragen** (2–6 Optionen, eine richtige Antwort, optionale Erklärung und Bilder für Abbildungen oder Tabellen): von Hand schreiben, aus einer JSON-Datei importieren oder mit KI erzeugen. Die App erstellt anhand deiner Materialien einen Prompt; füge ihn in dein KI-Tool (ChatGPT, Gemini, Claude – die kostenlose Version genügt) ein und füge die Antwort wieder ein.
- **Prüfungseinstellungen**: Anzahl der Fragen, Dauer, Themen, Abzug für falsche Antworten (-1/3, -1/4 ...), Bestehensgrenze und Auswertung am Ende (Probeprüfung) oder sofort (Lernmodus).
- **Prüfungen absolvieren**: mit Timer, Markierung unsicherer Fragen und automatischer Speicherung des Fortschritts.
- **Ergebnisse** mit Fehlerübersicht und Erklärungen sowie einem Verlauf für jedes Projekt.
- **Backups**, damit nichts verloren geht und du deine Tests auf ein anderes Gerät übertragen kannst.

## Entwicklung starten

Voraussetzung: [Node.js](https://nodejs.org) 22 oder neuer.

```bash
npm install
npm run dev        # servidor local en http://localhost:5173
npm test           # tests unitarios
npm run build      # versión de producción en dist/
```

Technische Dokumentation:

- [Architektur und Entscheidungen](docs/ARQUITECTURA.md)
- [Fragenformat (JSON)](docs/FORMATO-PREGUNTAS.md)
- [Roadmap](docs/ROADMAP.md)
- [Mitwirken](CONTRIBUTING.md)

## Mitwirken

**Beiträge sind willkommen**, ob mit oder ohne Programmierung. Dein erster Beitrag? Folge der **[Anleitung für den ersten Beitrag in 5 Minuten](docs/PRIMERA-CONTRIBUCION.md)**: Es ist keine Installation nötig.

Jeder kann ohne vorherige Erlaubnis Änderungen per Fork und Pull Request vorschlagen. Die [Anleitung zum Mitwirken](CONTRIBUTING.md) erklärt die Schritte, auch für Beiträge im Browser.

| Wenn du dich auskennst mit ... | Du kannst ... | Hier anfangen |
|---|---|---|
| Programmierung (React/TypeScript) | Fehler beheben und Funktionen ergänzen | [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) |
| einem Prüfungsfach | einen eigenen Fragenkatalog schreiben | [bancos](bancos/README.md) |
| einer anderen Sprache | Oberfläche oder Dokumentation übersetzen | [sin código](https://github.com/Crustaxis/Tailor-test/labels/sin%20c%C3%B3digo) |
| der Nutzung der App | Fehler melden oder Ideen teilen | [Issue öffnen](https://github.com/Crustaxis/Tailor-test/issues/new/choose) |

> Jeder kann per Fork und Pull Request beitragen, ohne Einladung. Code-Bezeichner sind auf Englisch, Oberfläche und Dokumentation auf Spanisch. Issues und PRs auf Englisch sind willkommen. Starte mit einem [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) oder stelle Fragen in [Discussions](https://github.com/Crustaxis/Tailor-test/discussions).

### Mitwirkende

Vielen Dank an alle, die beigetragen haben!

- [@Crustaxis](https://github.com/Crustaxis) — Autor
- [@jjosec16](https://github.com/jjosec16) — Ergebnisse in Echtzeit ([#1](https://github.com/Crustaxis/Tailor-test/pull/1))
- [@jainkanika05](https://github.com/jainkanika05) — englische README ([#31](https://github.com/Crustaxis/Tailor-test/pull/31))
  <!-- Wenn ein PR von jemand Neuem gemergt wird, füge hier eine Zeile hinzu. -->

## Lizenz

[MIT](LICENSE): Du darfst Tailor-test frei verwenden, kopieren, verändern und weitergeben.
