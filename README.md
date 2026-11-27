# BuDi
Entwickler DUO

**BuDi ist ein Online-Shop (Drop-Shop), der so weit wie möglich automatisch läuft.**
Die Produkte kommen direkt vom Lieferanten zum Kunden. BuDi kümmert sich um Shop, Bestellungen und Werbung,
ohne eigenes Lager.

## Die Idee

Aus 6 guten Shop-Ideen wurden die 3 besten ausgewählt:

| # | Idee | Beispiel-Produkte | Warum |
|---|---|---|---|
| 1 | **Haustier-Zubehör** | Leckerli-Spielzeug, Fellbürsten, Reise-Napf | Halter geben gern Geld für ihr Tier aus, Käufe wiederholen sich, Produkte sind klein und günstig zu versenden |
| 2 | **Home-Office & Ordnung** | Laptop-Ständer, Kabel-Organizer, Schreibtisch-Lampen | Fester Bedarf, kaum Größen und kaum Rücksendungen, gut über Vorher-Nachher-Videos zu bewerben |
| 3 | **Fitness & Erholung zu Hause** | Massagepistole, Widerstandsbänder, Faszienrolle | Gute Gewinnspanne, Bedarf das ganze Jahr, stark nach Neujahr |

Bewusst **nicht** gewählt: Kleidung (viele Rücksendungen wegen Größen), Elektronik mit Akku (Versandregeln, Garantie-Ärger)
und Kosmetik (strenge Vorschriften in der EU).

**Neu:** 10 weitere Ideen wurden verglichen, siehe [IDEEN.md](IDEEN.md). Favorit dort: personalisierte Haustier-Geschenke.

**Start:** zuerst Idee 1 mit 5 bis 10 Produkten testen, dann die anderen dazunehmen, wenn sich die Zahlen lohnen.

## Was automatisch laufen soll

- **Bestellung → Lieferant:** Eine Kundenbestellung geht automatisch an den Lieferanten weiter.
- **Versand-Infos:** Die Sendungsnummer geht automatisch per E-Mail an den Kunden.
- **Preise und Lagerbestand:** werden regelmäßig vom Lieferanten übernommen, damit nichts Ausverkauftes verkauft wird.
- **Übersicht:** Ein Dashboard zeigt Umsatz, Kosten und Gewinn pro Produkt.

Von Hand bleiben: Produkte auswählen, Werbung freigeben, Kundenfragen in Sonderfällen.

## Erste Version (MVP)

1. Shop mit den Produkten der 3 Ideen (Startseite, Produktseiten, Warenkorb, Kasse)
2. Bezahlung über einen bekannten Anbieter (z. B. Stripe oder PayPal)
3. Automatische Weiterleitung der Bestellungen an den Lieferanten
4. Pflichtseiten für Deutschland: Impressum, Datenschutz, AGB, Widerruf
5. Einfache Gewinn-Übersicht

## Ehrlich gesagt

- **Gewinn ist nicht garantiert.** Drop-Shops verdienen meist erst nach Tests mit Werbung, und viele Produkte lohnen sich nicht.
  Darum zuerst klein starten, Zahlen messen und nur das ausbauen, was sich rechnet.
- **Vor dem ersten Verkauf nötig:** Gewerbe anmelden, Impressum mit echter Adresse, Rechtstexte prüfen lassen.

## Technik (entschieden)

- **Shopify**: schnell startklar, Bezahlung eingebaut, fertige Apps leiten Bestellungen automatisch an Lieferanten weiter
- Eigene Zusatz-Werkzeuge (z. B. Gewinn-Übersicht) bei Bedarf mit Next.js, wie das [Copilot Pro Dashboard](https://github.com/diegopagliuca87-lab/copilot-pro-dashboard)

## Nächste Schritte

- [x] Richtung festlegen: Online-Shop statt Projektplaner
- [x] Die 3 besten Ideen festlegen
- [ ] Lieferanten pro Idee finden und Preise vergleichen
- [x] Shop-System wählen: Shopify
- [x] Test-Shop auf Shopify angelegt, 6 Beispiel-Produkte (2 pro Idee)
- [ ] Shop in eigenem Shopify-Konto speichern
- [ ] Echte Produktbilder, Lieferanten-App, Testbestellung
- [ ] Rechtliches klären, dann online gehen
