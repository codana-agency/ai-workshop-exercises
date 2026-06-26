# 09-sturen-via-guards

> **Oefenfiche.** Lees deze fiche volledig vóór je begint.

## Onderdeel / Thema

Gedrag sturen via **guards** in plaats van via prompts. Je mag de agent
**niet** met instructies bijsturen; je corrigeert ongewenst gedrag enkel door de
**guards** aan te passen: lint-regels, "test na elke wijziging", conventies,
pre-commit hooks en CI.

## AI-rol & niveau

- **AI-rol:** harness
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** je leert het vangnet (guards) zó inrichten dat de agent
  automatisch in het gareel loopt — schaalbaarder en betrouwbaarder dan elke
  keer met de hand of via prompts bijsturen ("humans on the loop").

## Geschatte tijd

± 30 min. (richtlijn voor één duo)

## Context

Je krijgt een klein TS-project met bewust **ongewenst gedrag**: gebruik van
`any`, achtergebleven `console.log`, losse gelijkheid (`==`), gemuteerde
module-state en functies zonder tests (zie `src/`). De guards staan bewust **te
soepel**:

- `eslint.config.mjs` heeft de relevante regels **uitgezet**.
- `.husky/pre-commit` is een **lege scaffold** die niets afdwingt.
- `.github/workflows/ci.yml` en `scripts/ci.sh` draaien **alleen de tests**.

Daardoor komt slechte code er nu gewoon door. Codana-specifieke conventies
kunnen later worden ingeplugd; de starter is nu generiek-realistisch.

## Leerdoel

- Je kunt ongewenst agent-gedrag corrigeren door **guards** aan te scherpen
  (lint, format, typecheck, tests, hooks, CI) in plaats van via prompts.
- Je kunt beoordelen **welke guard waar** het effectiefst ingrijpt (snelste
  feedback, hardste blokkade, minste ruis).

## Opdracht in stappen

1. Lees `src/` en draai de guards: `npm test`, `npm run lint`, `npm run ci`.
   Stel vast dat het ongewenste gedrag er nu gewoon doorheen glipt.
2. **Scherp de guards aan** (niet de prompts!). Bijvoorbeeld:
   - zet lint-regels aan in `eslint.config.mjs`
     (`no-explicit-any`, `no-console`, `eqeqeq`, `no-unused-vars`, ...);
   - laat `.husky/pre-commit` daadwerkelijk `lint` + `format` + `test` draaien;
   - vul `ci.yml` / `scripts/ci.sh` aan met de ontbrekende stappen;
   - leg een conventie vast (bv. testdrempel of "geen `any`").
3. **Laat de agent nu de code opschonen** binnen die guards. Je mag de agent een
   neutrale taak geven ("zorg dat de checks groen zijn"), maar je stuurt het
   *gewenste gedrag* via de guards, niet door in de prompt te zeggen *hoe* hij
   moet refactoren.
4. **Observeer** welke guard welk gedrag afving en in welke volgorde de agent
   reageerde.
5. **Klaar** wanneer: de aangescherpte guards groen zijn op nette code, en het
   oorspronkelijke ongewenste gedrag door minstens één guard zou worden
   geblokkeerd. Review samen welke guards het meest opleverden.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- Code aanpassen om de (door jou aangescherpte) guards groen te krijgen.
- Uitleggen waarom een guard faalt.

**NIET:**

- Via prompts gestuurd worden over *hoe* de code eruit moet zien ("gebruik geen
  any", "verwijder console.log" — dat hoort in de guards, niet in de prompt).
- Guards uitzetten, omzeilen of versoepelen om "groen" te worden.
- `--no-verify` of vergelijkbare ontsnappingen gebruiken.

## Randvoorwaarden & guards

- **Dependency-bestand:** `package.json` (npm).
- **Lint/format:** ESLint (+ `typescript-eslint`) en Prettier — **bewust te
  soepel**; dit is wat je aanscherpt (`npm run lint`, `npm run format`).
- **Test-runner:** Vitest (`npm test`, met optionele v8-coverage).
- **Hooks/CI (verplicht in deze oefening):** `.husky/pre-commit` (scaffold),
  `.github/workflows/ci.yml` en `scripts/ci.sh` (`npm run ci`) — allemaal nog
  minimaal en door jou uit te bouwen.
- **Niet aanraken:** de bewust ongewenste code in `src/` is het startpunt; pas
  het gedrag aan via guards + een opschoonronde, niet door de oefening te
  "ontwijken".

## Reflectievragen

- Welke guard ving het ongewenste gedrag het snelst/hardst af?
- Wat is het verschil in betrouwbaarheid tussen sturen via guards en via prompts?
- Welke guard gaf veel ruis of valse positieven, en hoe stem je dat af?
- Welke guards zou je in je echte team-repo standaard willen hebben?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** tijd tot de aangescherpte guards groen
  zijn op opgeschoonde code.
- **Kwaliteit:** hoeveel van het ongewenste gedrag (any, console.log, `==`,
  ongetest) wordt nu door een guard geblokkeerd?
- **Aantal rework-iteraties:** hoeveel guard-/fixrondes tot alles groen +
  akkoord.

## Verder experimenteren

- Voeg een **commit-msg** hook of een lint-staged-achtige stap toe.
- Zet een testdekkings-drempel in de CI en kijk hoe de agent erop reageert.
- Draai het om: versoepel één guard bewust en kijk welk gedrag er weer
  doorheen glipt.
