# Origami-Werkstatt

Eine kleine Web-App für Kinder: Origami-Figuren mit Schritt-für-Schritt-Anleitung.
Jede Figur wird aus **einem einzigen DIN-A4-Blatt** gefaltet.

**Online:** https://m8ai.github.io/origami/

## Figuren

| Figur | Schwierigkeit | Papier |
|---|---|---|
| Hundegesicht | ★ | A4 → Quadrat |
| Papierflieger | ★ | direkt A4 |
| Fächer | ★ | direkt A4 |
| Marienkäfer | ★ | A4 → Quadrat |
| Pinguin | ★ | A4 → Quadrat |
| Briefumschlag | ★ | direkt A4 |
| Papierhut | ★★ | direkt A4 |
| Trinkbecher | ★★ | A4 → Quadrat |
| Katzengesicht | ★★ | A4 → Quadrat |
| Tulpe (Stiel aus dem Reststreifen) | ★★ | A4 → Quadrat |
| Himmel und Hölle | ★★ | A4 → Quadrat |
| Tannenbaum | ★★ | A4 → Quadrat |
| Herz | ★★ | A4 → Quadrat |
| Hase | ★★ | A4 → Quadrat |
| Wal | ★★ | A4 → Quadrat |
| Monster-Lesezeichen | ★★ | A4 → Quadrat |
| Segelflieger | ★★ | direkt A4 |
| Papierschiff | ★★★ | direkt A4 |

Bei „A4 → Quadrat“ zeigen die ersten Schritte, wie man aus dem A4-Blatt ein Quadrat macht.

## Funktionen

- Große Faltbilder (SVG) mit Tal-/Bergfalten und Pfeilen
- Weiter/Zurück per Knopf, Wischen oder Pfeiltasten
- 🔊 Vorlesen der Schritte (Sprachausgabe des Browsers)
- „Geschafft!“-Haken für fertige Figuren (im Browser gespeichert)
- Funktioniert auf Handy, Tablet und PC – ohne Server, ohne Tracking

## Lokal ansehen

Einfach `index.html` im Browser öffnen.

## Neue Figur hinzufügen

In `js/figures.js` ein neues Objekt anlegen und in `FIGURES` eintragen.
Die Zeichenhelfer (`P`, `V`, `M`, `A`, `FLIP` …) stehen in `js/draw.js`.
Mit `js/fold.js` lassen sich die Papierformen nach jeder Faltung berechnen (Beispiele in `js/figures2.js`).

## Veröffentlichung

Der Workflow `.github/workflows/pages.yml` veröffentlicht bei jedem Push auf `main`
automatisch auf GitHub Pages (Einstellung: *Settings → Pages → Source: GitHub Actions*).
