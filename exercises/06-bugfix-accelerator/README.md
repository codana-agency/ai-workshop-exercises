# 06-bugfix-accelerator

> **Oefenfiche.** (Tom Lab A.) Lees deze fiche volledig voor je begint. De
> Flask-app staat in [`src/`](src/), de tests in [`tests/`](tests/). Eén test
> staat bewust **rood**: hij reproduceert de gemelde bug.

## Onderdeel / Thema

Reproduceerbare bug met bekende impact systematisch oplossen. Je laat AI
**meerdere** oorzaken en fixstrategieën voorstellen, kiest er één, implementeert
die, en legt het gedrag vast met regressietests.

## AI-rol & niveau

- **AI-rol:** orchestrator
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** een debugproces aansturen — eerst reproduceren, dan
  hypotheses laten genereren, gericht kiezen, en de fix met tests verankeren in
  plaats van "tot het werkt" te prikken.

## Geschatte tijd

25 min. (richtlijn voor één duo)

## Context

Je krijgt een kleine **Todo-API** in Flask (`src/app.py`) met de gebruikelijke
endpoints: todo's aanmaken, opvragen, bijwerken, verwijderen en lijsten met een
filter. De codebase is klein en draait zonder problemen op te starten.

Er is een bug gemeld door een gebruiker:

> **Symptoom:** "Als ik in de lijst filter op nog niet voltooide taken
> (`GET /todos?completed=false`), krijg ik tóch voltooide taken terug. Filteren
> op voltooide taken (`?completed=true`) lijkt wél te kloppen."

De impact is duidelijk en reproduceerbaar. De **oorzaak** ligt niet vast: dat
is precies wat je in deze oefening moet achterhalen. De rode test
`test_filter_open_todos_returns_only_open` legt het symptoom vast.

> _Codana-context kan hier later worden ingeplugd: vervang deze Todo-API door
> een klein, reëel endpoint uit een interne service met een echte gemelde bug._

## Leerdoel

- Je kunt een bug **eerst reproduceren** met een falende test voordat je begint
  te fixen.
- Je kunt AI inzetten om **meerdere** oorzaak-hypotheses en fixstrategieën te
  genereren, er bewust één te kiezen, en de fix te borgen met regressietests
  zonder bestaand gedrag te breken.

## Opdracht in stappen

1. **Reproduceer** — Draai `pytest` en bevestig dat
   `test_filter_open_todos_returns_only_open` rood staat en de andere tests
   groen. Begrijp het symptoom.
2. **Hypotheses** — Vraag AI om **meerdere** mogelijke oorzaken én bijbehorende
   fixstrategieën (minstens 2-3), met de trade-offs per aanpak.
3. **Kies & implementeer** — Kies één strategie, beargumenteer waarom, en pas
   `src/app.py` aan.
4. **Borg met regressietests** — Voeg minstens één regressietest toe die deze
   bug in de toekomst afvangt; dek ook aangrenzende waarden af (bv. `true`,
   `false`, ontbrekende parameter).
5. **Klaar wanneer:** alle tests groen (inclusief de eerder rode), de fix is
   onderbouwd, en de regressietests dekken de bug af.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- Meerdere oorzaak-hypotheses en fixstrategieën voorstellen, met trade-offs.
- Helpen de fout te lokaliseren en randgevallen voor regressietests voorstellen.
- De gekozen fix reviewen en verbeterpunten benoemen.

**NIET:**

- Blind de eerste de beste fix doordrukken zonder dat je de oorzaak begrijpt.
- De bestaande tests aanpassen of weghalen om "groen" te forceren.
- De rode reproductietest verwijderen in plaats van de oorzaak op te lossen.

## Randvoorwaarden & guards

- **Dependency-bestand:** `requirements.txt` (Flask) + `requirements-dev.txt`
  (pytest + ruff).
- **Lint/format:** Ruff — `ruff check .` en `ruff format --check .`.
- **Test-runner:** pytest — `pytest`.
- **Hooks/CI (optioneel):** n.v.t.
- **Niet aanraken:** de bestaande tests in `tests/` leggen het gewenste gedrag
  vast. Je voegt tests toe maar wijzigt of verwijdert de bestaande niet.

## Reflectievragen

- Hoeveel oorzaak-hypotheses gaf de AI, en hoe beoordeelde je welke de juiste
  was — kon je dat zelf verifiëren?
- Loste je fix de oorzaak op of enkel het symptoom van deze ene test?
- Hielp het reproduceren-vóór-fixen je sneller of net trager dan meteen fixen?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** tijd tot de eerder rode test groen is.
- **Tijd tot alle tests groen:** tijd tot de volledige suite (incl. je
  regressietests) groen is.
- **Aantal rework-iteraties:** aantal fix-/reviewrondes na de eerste poging.

## Verder experimenteren

- Voeg een endpoint of filter toe (bv. filteren op titel) en bouw bewust een
  tweede, andere bug in om het proces te herhalen.
- Vervang de in-memory opslag door een echte datastore en kijk welke nieuwe
  randgevallen ontstaan.
- Schrijf de regressietests eerst (TDD-stijl) en laat AI pas daarna de fix
  voorstellen.
