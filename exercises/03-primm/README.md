# 03-primm

> **Oefenfiche.** Lees deze fiche volledig voor je begint. Werk daarna in
> [`PRIMM.md`](PRIMM.md) de vijf stappen af. De starter-code staat in
> [`src/`](src/), de characterization-tests in [`tests/`](tests/).

## Onderdeel / Thema

PRIMM-cyclus (**P**redict → **R**un → **I**nvestigate → **M**odify → **M**ake)
op bestaande, onbekende code. AI is hier **mentor** die je begrip aanscherpt,
niet de uitvoerder die de code voor je schrijft.

## AI-rol & niveau

- **AI-rol:** mentor
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** bestaande code zelfstandig lezen en redeneren over gedrag,
  en AI gericht inzetten om je begrip te toetsen in plaats van code te genereren.

## Geschatte tijd

25 min. (richtlijn voor één duo)

## Context

Je krijgt een klein, op zichzelf staand programma dat je nog nooit zag:
`src/csv_parser.py`. Het splitst één CSV-regel in losse velden en is opgebouwd
als een expliciete **toestandsmachine**. Het ondersteunt velden tussen
aanhalingstekens (die een komma mogen bevatten) en de klassieke truc om een
quote te escapen door hem te verdubbelen (`""`).

Het gedrag is niet altijd evident: bij sommige invoer doet de parser iets dat je
op het eerste gezicht niet verwacht, en er zit een **verborgen randgeval** in.
Dit is precies het soort code dat je in het dagelijks werk moet kunnen lezen en
beoordelen voor je het vertrouwt — ook (juist) als een AI het geschreven heeft.

> _Codana-context kan hier later worden ingeplugd: vervang `csv_parser.py` door
> een echt, klein maar niet-evident stuk code uit een interne codebase._

## Leerdoel

- Je kunt het gedrag van onbekende code **voorspellen** door ze te lezen, en je
  voorspelling toetsen aan de werkelijke uitvoer.
- Je kunt AI als **mentor** inzetten (uitleg, "waarom", trade-offs) om je begrip
  te verdiepen, en herkent wanneer AI-inzet een shortcut wordt die begrip
  vervangt.

## Opdracht in stappen

1. **Predict** — Lees `src/csv_parser.py` en vul in `PRIMM.md` je voorspelling
   in voor elke voorbeeldregel. Draai nog **niets**.
2. **Run** — Voer `python src/csv_parser.py` en `pytest` uit en vergelijk de
   echte output met je voorspelling.
3. **Investigate** — Gebruik AI als mentor: vraag *waarom* verrassende regels
   het resultaat geven, welke trade-offs de aanpak heeft, en welke invoer fout
   kan lopen. Spoor het verborgen randgeval op.
4. **Modify** — Voer één kleine, gerichte wijziging door (bv. het randgeval
   expliciet maken) en draai de tests opnieuw.
5. **Make** — Bouw een kleine eigen uitbreiding met minstens één eigen test.
   Klaar wanneer: alle stappen in `PRIMM.md` ingevuld, tests groen, en je het
   gedrag in eigen woorden kunt uitleggen.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- Uitleg geven over hoe de toestandsmachine een concrete invoer verwerkt.
- Verhelderende (weder)vragen stellen en je voorspellingen uitdagen.
- Trade-offs benoemen (toestandsmachine vs. `split` vs. `csv`-module) en
  mogelijke randgevallen voorstellen om te onderzoeken.

**NIET:**

- De finale code voor stap Modify/Make schrijven — die typ je zelf.
- Het verborgen randgeval meteen oplossen of de oplossing voorzeggen voordat je
  het zelf hebt onderzocht.
- De bestaande characterization-tests aanpassen om iets "groen" te krijgen.

## Randvoorwaarden & guards

- **Dependency-bestand:** `pyproject.toml` (geen runtime-dependencies; dev:
  pytest + ruff).
- **Lint/format:** Ruff — `ruff check .` en `ruff format --check .`.
- **Test-runner:** pytest — `pytest`.
- **Hooks/CI (optioneel):** n.v.t.
- **Niet aanraken:** de bestaande tests in `tests/test_csv_parser.py` leggen het
  huidige gedrag vast; voeg er tests aan toe maar wijzig ze niet om gedrag te
  verbergen.

## Reflectievragen

- Hoe goed kwam je voorspelling overeen met de werkelijke output? Waar werd je
  onzeker, en waarom?
- Heeft de AI je begrip echt vergroot, of werd het een shortcut waarmee je code
  overnam zonder te snappen waarom ze werkt?
- Welke vraag aan de AI bracht je het meeste inzicht?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** tijd tot je Modify-wijziging klaar is
  en de tests groen blijven.
- **Kwaliteit:** klopte je voorspelling; kun je het verborgen randgeval correct
  uitleggen; is je Make-uitbreiding getest.
- **Aantal rework-iteraties:** aantal keer dat je je voorspelling of wijziging
  moest bijstellen na het draaien/onderzoeken.

## Verder experimenteren

- Laat de parser een **expliciete fout** geven bij een niet-afgesloten quoted
  veld, en bespreek of dat altijd wenselijk is.
- Breid uit naar `parse_csv` voor meerdere regels, of maak het scheidingsteken
  instelbaar.
- Draai de AI-rol om: laat AI eerst een implementatie genereren en gebruik
  daarna PRIMM om die te beoordelen.
