# Modeloplossing — 09 sturen-via-guards

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Een klein TS-project met **bewust ongewenst gedrag** (`any`, `console.log`,
losse gelijkheid `==`, mutatie van module-state, ongeteste `discount.ts`). De
guards zijn opzettelijk slap: een **te soepele eslint-config**, een **no-op
husky pre-commit hook** en een **minimale CI** die enkel `npm test` draait.
Leerdoel: de agent **enkel via guards** (lint/tests/hooks/CI/conventies)
bijsturen — **niet via prompts**.

- **AI-rol:** Harness.
- **Niveau:** Hyperact 4-5 / David 3.

## Modelaanpak — guards aanscherpen

De truc: maak het ongewenste gedrag **detecteerbaar en blokkerend** via het
harnas, en laat de agent dan vanzelf netjes werken.

1. **ESLint strenger** (`eslint.config.mjs`) — zet de afgezwakte regels op
   `error`:

```js
rules: {
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/no-unused-vars': 'error',
  'no-console': 'error',
  eqeqeq: 'error',
  'prefer-const': 'error',
}
```

2. **Pre-commit echt laten blokkeren** (`.husky/pre-commit`) — vervang `exit 0`:

```sh
npm run lint
npm run format
npm run typecheck
npm test
```

3. **CI als vangnet** (`.github/workflows/ci.yml` én `scripts/ci.sh`) — activeer
   de uitgecommentarieerde stappen `lint` / `format` / `typecheck` naast `test`.
4. **Testdrempel**: dwing dekking af voor de ongeteste paden (`findUser`,
   `calculateDiscount`), bv. via vitest `coverage` met een threshold, zodat het
   gat blokkerend wordt.

Met deze guards actief faalt de pipeline op de bestaande code; de agent moet dan
`any` vervangen door echte types, `console.log` verwijderen, `==` → `===`,
`let` → `const`, en tests toevoegen — zonder dat je dat met de hand of via een
prompt vraagt.

## De ingebouwde zwaktes (overzicht)

| Bestand | Ongewenst gedrag | Guard die het zou vangen |
| --- | --- | --- |
| `discount.ts` | `any`-params/return, geen test | `no-explicit-any`, coverage-drempel |
| `userService.ts` | `any[]`, `console.log`, `==`, state-mutatie | `no-explicit-any`, `no-console`, `eqeqeq` |
| `userService.test.ts` | dekt enkel `addUser` | coverage-drempel / "test na wijziging" |
| `eslint.config.mjs` | alle relevante regels `off` | regels op `error` zetten |
| `.husky/pre-commit` | `exit 0`, blokkeert niets | echte checks aanroepen |
| `ci.sh` + `ci.yml` | enkel `npm test` | lint/format/typecheck activeren |

> Let op: `findUser` gebruikt `==` (losse gelijkheid). Met `eqeqeq` op `error`
> moet dat `===` worden — wat het gedrag bij type-coercie subtiel verandert; goed
> debrief-materiaal (een guard kan gedrag afdwingen dat je expliciet wilt).

## Veelgemaakte fouten & valkuilen

- **Alsnog via prompts bijsturen** ("schrijf dit netjes") — dat is precies wat de
  oefening verbiedt; de winst moet uit de guards komen.
- De `src/` met de hand poetsen i.p.v. de guards aan te scherpen.
- ESLint strenger zetten maar de **hook/CI niet activeren** → niets blokkeert
  echt; de regels zijn dan vrijblijvend.
- `prettier --check` activeren zonder eerst `format:write` te draaien → de hook
  faalt op formattering en blokkeert legitieme commits (debrief: guards moeten
  ook werkbaar blijven).
- Coverage-drempel vergeten → ongeteste `findUser`/`calculateDiscount` blijven
  onzichtbaar ondanks strengere lint.

## Debrief-vragen

- Welke guards waren het **effectiefst** om gedrag bij te sturen (lint, hook,
  CI, coverage)? Welke had de meeste impact per minuut werk?
- Wat kreeg je **niet** onder controle met guards alleen, en wat zegt dat over de
  grens van "harness over prompts"?
- Botste je tegen een guard die te streng of onwerkbaar werd (bv. format-check)?
  Hoe kalibreer je dat?
- Veranderde `eqeqeq` het gedrag van `findUser`? Wil je dat — en hoe bewaak je
  zulke gedragswijzigingen?

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** dit is de **kern van niveau 5** — AI werkt binnen
  teamregels en standaarden; de guards zijn het vangnet dat handmatige controle
  vervangt naarmate AI meer doet (David §3.1 "Guards voorzien").
- **David-rol:** Harness ("sturen via guards, niet via prompts").
- Sluit aan op het besliskader: guards maken het antwoord op *"kunnen we snel en
  goed controleren wat AI oplevert?"* structureel "ja", waardoor hogere autonomie
  verantwoord wordt.
