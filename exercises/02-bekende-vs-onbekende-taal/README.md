# 02-bekende-vs-onbekende-taal

> **Oefenfiche.** Dezelfde kata, drie keer, in drie talen. Het doel is niet de
> kata zelf, maar **voelen waar je discerner-grens ligt**: kun je AI-output nog
> echt beoordelen in een taal die je minder goed kent?

## Onderdeel / Thema

Bekende vs. onbekende taal. Je lost één keer dezelfde, strak gespecificeerde
kata op in TypeScript (huisstack, "bekend"), Python en PHP ("minder bekend"). Je
merkt hoe je zekerheid over de AI-output verschuift naarmate de taal je minder
vertrouwd is.

## AI-rol & niveau

- **AI-rol:** discerner
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** beoordelen of AI-output correct is in een taal die je niet
  vloeiend leest — en eerlijk benoemen waar die beoordeling onbetrouwbaar wordt.

## Geschatte tijd

±30 min. (richtlijn voor één duo: ~10 min. per taalronde)

## Context

Je krijgt drie zelfstandige subprojecten (`typescript/`, `python/`, `php/`) met
**exact dezelfde kata**: een Romeinse-cijfer-omzetter `toRoman` / `to_roman`.
In elk subproject staat een functie-stub die nog niets doet en een
testsuite die het gewenste eindgedrag al vastlegt (de tests staan dus **rood**).

De specificatie is in alle drie de talen identiek:

- Zet gehele getallen in het bereik **1..3999** om naar een Romeins cijfer.
- Gebruik de standaard **aftrekkende notatie** (IV, IX, XL, XC, CD, CM).
- Geef een fout bij waarden buiten 1..3999 (en bij niet-gehele waarden waar de
  taal dat niet al afdwingt).
- Voorbeelden: `1 -> "I"`, `4 -> "IV"`, `2024 -> "MMXXIV"`, `3999 -> "MMMCMXCIX"`.

> Codana-context kan hier later worden ingeplugd door de kata te vervangen door
> een klein, gelijkwaardig stukje domeinlogica in dezelfde drie talen.

## Leerdoel

- Je kunt benoemen **waar** je AI-output nog zelfstandig kunt verifiëren en waar
  je leunt op de tests/AI omdat je de taal onvoldoende leest.
- Je leert dezelfde gedragsspecificatie als ankerpunt gebruiken, los van de taal.

## Opdracht in stappen

1. **Ronde 1 — bekende taal.** Open `typescript/`. Lees `src/romanNumerals.ts` en
   `tests/romanNumerals.test.ts`. Laat de AI helpen de stub te implementeren tot
   alle tests groen zijn. Noteer hoe zeker je bent dat de oplossing klopt.
2. **Ronde 2 — minder bekende taal.** Doe hetzelfde in `python/`
   (`src/roman_numerals.py` + `tests/test_roman_numerals.py`).
3. **Ronde 3 — minder bekende taal.** Doe hetzelfde in `php/`
   (`src/RomanNumerals.php` + `tests/RomanNumeralsTest.php`).
4. **Klaar** wanneer per subproject alle tests groen zijn én je per ronde hebt
   ingevuld hoe goed je de output zelf kon beoordelen.

> Reflecteer **na elke ronde** kort: kon je de AI-output echt beoordelen, of
> vertrouwde je vooral op de groene tests? Hoe zeker ben je op een schaal 1-5?

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- De stub helpen implementeren en idioom in de minder bekende taal uitleggen.
- Edge cases en notatie-regels toelichten (waarom `900 = CM` en niet `DCCCC`).
- Trade-offs tussen aanpakken benoemen.

**NIET:**

- De tests aanpassen of verzwakken om "groen" te halen.
- De gedeelde specificatie veranderen tussen de talen (gedrag moet gelijk zijn).

## Randvoorwaarden & guards

Elk subproject is een zelfstandig project met eigen guards (zie
`TEMPLATE/CONVENTIONS.md`):

- **Dependency-bestand:** `typescript/package.json` · `python/pyproject.toml`
  (+ `requirements-dev.txt`) · `php/composer.json`
- **Lint/format:** eslint + prettier (TS) · ruff (Python) · phpcs PSR-12 (PHP)
- **Test-runner:** vitest (TS) · pytest (Python) · phpunit (PHP)
- **Hooks/CI (optioneel):** n.v.t.
- **Niet aanraken:** de testbestanden (`tests/`) in elk subproject leggen het
  gewenste eindgedrag vast en mogen niet gewijzigd worden.

## Reflectievragen

- In welke taal kon je de AI-output regel voor regel beoordelen, en in welke
  leunde je vooral op de tests?
- Waar werd je het meest onzeker, en wat had je nodig om die onzekerheid weg te
  nemen (extra test, uitleg, andere bron)?
- Wat zegt dit over wanneer je AI wél/niet zonder extra controles laat werken?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** per taalronde (TS / Python / PHP).
- **Kwaliteit:** alle tests groen zonder de tests te wijzigen; klopt de notatie.
- **Aantal rework-iteraties:** review-/fixrondes per taal tot groen + akkoord.

## Verder experimenteren

- Voeg een extra edge case toe (bv. invoer als string) in één taal en kijk of je
  hetzelfde gedrag idiomatisch in de andere twee kunt borgen.
- Draai de rollen om: laat de minst bekende taal de "referentie" zijn.
- Zet een guard strenger (bv. ruff/eslint regel) en zie wat dat met de AI-flow doet.
