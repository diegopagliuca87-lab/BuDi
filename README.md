# BuDi
Entwickler DUO

**BuDi ist ein Projektplaner für ein Zweier-Team.** Zwei Entwickler sehen an einem Ort, was zu tun ist,
wer gerade woran arbeitet und was schon fertig ist, ohne lange Absprachen per Chat.

## Für wen?

Für zwei Personen, die gemeinsam an einem Software-Projekt arbeiten (Freunde, Kollegen, Lern-Duo).
BuDi ist bewusst klein: kein großes Firmen-Tool, sondern genau das, was ein Duo braucht.

## Erste Version (MVP)

Die erste Version muss diese Dinge können, nicht mehr:

1. **Aufgaben-Board** mit drei Spalten: *Offen*, *In Arbeit*, *Fertig*. Aufgaben per Klick verschieben.
2. **Aufgaben anlegen und bearbeiten:** Titel, kurze Beschreibung, Priorität (hoch/mittel/niedrig).
3. **Zuständigkeit:** Jede Aufgabe gehört Person A, Person B oder beiden.
4. **Wochenziel:** Ein Satz oben auf dem Board: "Was wollen wir diese Woche schaffen?"
5. **Kurzer Verlauf:** Wer hat wann was verschoben oder erledigt.

## Später (nicht in der ersten Version)

- Anmeldung mit GitHub, damit beide ihr eigenes Konto haben
- Aufgaben mit GitHub-Issues verknüpfen
- Erinnerungen und eine kurze Wochen-Zusammenfassung
- Zweites Duo / mehrere Projekte

## Technik (Vorschlag)

- Next.js mit TypeScript und Tailwind CSS (wie das [Copilot Pro Dashboard](https://github.com/diegopagliuca87-lab/copilot-pro-dashboard))
- Speicherung zuerst im Browser, später eine kleine Datenbank
- Online stellen über Vercel

## Offene Fragen

- **Wer ist die zweite Person im Duo?** Noch offen. Sobald klar, wird sie hier eingetragen und zum Projekt eingeladen.
- Wie arbeiten wir zusammen? Vorschlag: Jede Änderung über einen Pull Request, den die andere Person kurz prüft.

## Nächste Schritte

- [x] Ziel und erste Version festlegen (diese README)
- [ ] Zweite Person festlegen und einladen
- [ ] Grundgerüst anlegen (Next.js)
- [ ] Aufgaben-Board bauen
- [ ] Online stellen
