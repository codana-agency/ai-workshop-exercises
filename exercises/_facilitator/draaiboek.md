# Draaiboek (begeleidersmateriaal)

Per oefening één sectie met tijdsduur, leerdoel, begeleidingstips,
veelgemaakte fouten en debrief-vragen. De inhoud hieronder is ingevuld op basis
van de uitgewerkte oefeningen; de volledige modelaanpak per oefening staat in
`solutions/<NN-naam>/SOLUTION.md`.

> Dit is begeleidersmateriaal en is **niet** bedoeld voor deelnemers.

## Algemene aanpak

- **Werkvorm:** 70% hands-on, werken in duo's, wissel per oefenblok.
- **Kwaliteitsregel:** output telt pas na menselijke review + groene tests.
- **Meten:** noteer per duo op `meetblad.md` — tijd, kwaliteit en rework.
- **Niveau-kader:** houd niveau 4-5 (Hyperact) / 3 (David) aan: AI doet stappen,
  de mens bewaakt. Gebruik bij twijfel de drie vragen: (1) wat is de impact als
  het fout loopt? (2) is de context duidelijk genoeg voor AI? (3) kunnen we snel
  en goed controleren wat AI oplevert?

## Koppeling aan het workshopprogramma

Blok 3 en Blok 4 horen bij elkaar: in **Blok 3** verzamelen de duo's per lab hun
meetdata (tijd, kwaliteit, rework op `meetblad.md`), in **Blok 4** worden die
data naast elkaar gelegd en vertaald naar teamdrempels. De labs zijn dus zo
gekozen dat ze in Blok 4 onderling vergelijkbaar zijn.

- **Blok 3 — Hands-on labs in duo's (75 min, 3 duo-blokken):** gebruik standaard
  **06 bugfix-accelerator (Tom Lab A)**, **07 test-lift-false-confidence (Tom
  Lab B)** en **08 refactor-gedragsbehoud (Tom Lab C + David refactor)**. Dit
  is exact Tom's labs A/B/C. Plan **~25 min per duo-blok** inclusief korte
  wissel (3 × 25 = 75 min). Laat elk duo per lab de meetpunten noteren — die zijn
  per lab afgestemd op wat in Blok 4 vergeleken wordt:
  - **06 (A):** tijd tot eerste werkende fix, tijd tot alle tests groen, aantal
    iteraties na review.
  - **07 (B):** toename zinvolle testcases, aantal gedetecteerde randgevallen,
    onderhoudbaarheid van de tests.
  - **08 (C):** complexiteitsreductie, impact op leesbaarheid, ongewenste
    gedragswijzigingen (idealiter nul).
- **Blok 4 — Vergelijking & kalibratie (30 min):** elke groep toont aanpak,
  fouten en winst op basis van de **ingevulde meetbladen uit Blok 3**. Bespreek
  per lab wat robuust werkte en wat niet, en **kalibreer de kwaliteitsdrempel per
  workflow**:
  - bij **A**: wat is "fix klaar" — wanneer is een regressietest goed genoeg?
  - bij **B**: wanneer is een test betekenisvol (i.p.v. groen-maar-leeg)?
  - bij **C**: hoe groot mag één veilige refactorstap zijn met gedragsbehoud?
  Vertaal de uitkomst naar het team-playbook (Blok 5).
- De overige oefeningen (**01-05, 09**) zijn de "experimenteer-bibliotheek per
  onderdeel" voor zelfstandig oefenen of latere sessies; ze vallen buiten de
  standaard Blok 3-rotatie maar gebruiken hetzelfde meetkader.

---

## Per oefening

### 01 — ai-als-mentor

- **Tijdsduur:** ~25 min.
- **Leerdoel:** AI als coach/sparringpartner inzetten i.p.v. code-generator; een
  subtiele spec (PHP-slugifier) zelf naar correcte code vertalen.
- **Begeleidingstips:** bewaak de harde constraint — AI mag **alleen** coachen,
  geen finale/plakbare code of 1-op-1 pseudocode. Stuur terug naar "leg uit /
  welk randgeval mis ik?" als een duo toch om code vraagt. Let op de drie
  struikelblokken: `ß → ss`, bewerkingsvolgorde (transliteratie → lowercase →
  collapse → trim → cap → opnieuw trim), en de trailing-hyphen na het cappen.
- **Veelgemaakte fouten:** alsnog "schrijf dit voor mij" vragen; cappen vóór
  trimmen; `ß` als één teken vervangen; `iconv`-output blind vertrouwen.
- **Debrief-vragen:** Welke hint gaf het meeste inzicht, welke leidde af? Welk
  randgeval had je zónder de tests gemist? Kon je elke hint echt beoordelen?
- **Modeloplossing:** `solutions/01-ai-als-mentor/SOLUTION.md`

### 02 — bekende-vs-onbekende-taal

- **Tijdsduur:** ~30 min. (~10 min. per taalronde: TS → Python → PHP).
- **Leerdoel:** de grens van je discerner-rol voelen over 3 talen (Romeinse-
  cijfer-kata); benoemen waar je AI-output nog echt kunt verifiëren.
- **Begeleidingstips:** laat per ronde een zekerheidscijfer (1-5) noteren. Het
  scharnierpunt: de **drie suites verschillen** — PHP laat de niet-integer-test
  weg (de `int`-hint dwingt het al af), TS en Python testen `3.5` wél. Wie
  klakkeloos kopieert tussen talen, schrijft overbodige óf juist ontbrekende
  validatie. Maak dat expliciet zichtbaar.
- **Veelgemaakte fouten:** output in de onbekende taal niet echt valideren
  ("groen = goed"); de integer-check vergeten in TS/Python; fouttype verwarren
  (`InvalidArgumentException` vs. `ValueError` vs. `RangeError`).
- **Debrief-vragen:** Bij welke taal kon je de output regel voor regel
  beoordelen, en bij welke leunde je op de tests? Viel je het suite-verschil op?
  Wat betekent dat voor "de tests zijn mijn vangnet"?
- **Modeloplossing:** `solutions/02-bekende-vs-onbekende-taal/SOLUTION.md`

### 03 — primm

- **Tijdsduur:** ~25 min.
- **Leerdoel:** AI als leermiddel binnen Predict-Run-Investigate-Modify-Make op
  een onbekende toestandsmachine-CSV-parser (Python).
- **Begeleidingstips:** bewaak dat ze **eerst voorspellen** (Predict) en niet
  meteen naar "Make" springen. Stuur richting het verborgen randgeval: regel 5
  (`x,"y,z`) — een niet-afgesloten quote die door de onvoorwaardelijke eindflush
  stil als "afgesloten" wordt behandeld (geen fout). Ook regel 4 (`"ab"cd`) is
  een verrasser (stille concatenatie → `abcd`).
- **Veelgemaakte fouten:** AI-uitleg blind vertrouwen (copy-paste i.p.v. zelf
  verifiëren); regel 5 voorspellen als een crash; Modify te groot maken.
- **Debrief-vragen:** Hielp AI om de code beter te begrijpen, of werd het een
  shortcut? Kun je het verborgen randgeval in eigen woorden uitleggen? Waar
  moest je AI-uitleg zelf nog verifiëren?
- **Modeloplossing:** `solutions/03-primm/SOLUTION.md`

### 04 — spec-driven-feature

- **Tijdsduur:** ~30 min.
- **Leerdoel:** AI als criticus van je eigen spec inzetten, vóór er code is
  (TS prijs-/kortingscalculator).
- **Begeleidingstips:** bewaak de volgorde — **eerst `SPEC.md`**, dan AI de
  gaten laten vinden, pas dan bouwen. De bewuste "gaten" die een goede
  spec-review boven moet halen: afrondingsregel (half-up), stacking-cap van 15%,
  de volgorde rond-en-cap, onbekende promo stil negeren, case-insensitiviteit,
  lege order en input-validatie (`RangeError`).
- **Veelgemaakte fouten:** te vage spec, meteen laten bouwen; de acceptance-tests
  napluizen en hard-coden; floor/round-half-even i.p.v. half-up; kortingen apart
  afronden i.p.v. percentages optellen-cappen-afronden.
- **Debrief-vragen:** Welke gaten vond de AI die je zelf miste? Waar was je spec
  achteraf nog te vaag? Verschoof je review van "ziet de code er oké uit?" naar
  "voldoet dit aan de spec?"?
- **Modeloplossing:** `solutions/04-spec-driven-feature/SOLUTION.md`

### 05 — fullstack-feature-slice

- **Tijdsduur:** ~30 min.
- **Leerdoel:** buiten je eigen laag werken; architect-rol ervaren (React/TS-
  frontend + Flask-API, "voeg item toe").
- **Begeleidingstips:** koppel frontend-profielen aan het API-werk en omgekeerd.
  De GET-helft is al bedraad; de gaten zijn **`POST /api/items`** (validatie +
  persistentie, 201/400) en de **frontend-wiring** (`addItem` POST + `handleAdd`
  die de lijst bijwerkt). Laat het JSON-contract (vorm + statuscodes) eerst
  expliciet maken — dat is de echte koppeling tussen de lagen.
- **Veelgemaakte fouten:** de "andere" laag niet reviewen; `addItem`
  implementeren maar `handleAdd` niet aansluiten; 200 i.p.v. 201; server-side
  validatie vergeten; React-state muteren i.p.v. nieuwe array.
- **Debrief-vragen:** Welke laag kon je goed beoordelen, waar had je extra
  context nodig? Reviewde je de vreemde laag even kritisch als je eigen laag?
- **Modeloplossing:** `solutions/05-fullstack-feature-slice/SOLUTION.md`

### 06 — bugfix-accelerator (Tom Lab A — Blok 3, duo-blok A)

- **Tijdsduur:** ~25 min (Blok 3).
- **Leerdoel:** sneller van issue naar betrouwbare fix + regressietests
  (Python/Flask Todo-API).
- **Begeleidingstips:** laat eerst reproduceren (de rode test), dan AI **meerdere**
  oorzaken/fixstrategieën laten voorstellen, dán kiezen. Root cause: query-param
  `?completed=false` is de niet-lege string `"false"` → truthy → `if completed:`
  geeft de "true"-tak. Stuur naar een fix die de string echt naar bool parset
  (niet alleen `"false"` speciaal afvangen).
- **Veelgemaakte fouten:** fix zonder regressietest; eerste hypothese blind
  volgen; symptoom i.p.v. oorzaak fixen; de rode reproductietest verwijderen.
- **Debrief-vragen:** Hoe snel was de eerste werkende fix? Hoeveel iteraties na
  review? Loste je fix de oorzaak op of enkel het symptoom?
- **Meetpunten (→ Blok 4):** tijd tot eerste werkende fix, tijd tot alle tests
  groen, aantal iteraties na review.
- **Modeloplossing:** `solutions/06-bugfix-accelerator/SOLUTION.md`

### 07 — test-lift-false-confidence (Tom Lab B — Blok 3, duo-blok B)

- **Tijdsduur:** ~25 min (Blok 3).
- **Leerdoel:** testkwaliteit verhogen; false confidence detecteren (TS
  `money.ts`).
- **Begeleidingstips:** gebruik de handmatige mutaties (M1-M6 in `MUTATIONS.md`)
  om groene-maar-betekenisloze tests bloot te leggen — een test die groen blijft
  bij een mutatie test niets. De kern-bug: `splitEvenly` gooit restcenten weg
  (`splitEvenly(1000,3)` = 999, één cent kwijt). Laat ze het juiste gedrag
  vastpinnen, niet de buggy uitkomst. Optioneel: StrykerJS.
- **Veelgemaakte fouten:** veel tests die niets toevoegen (nog meer "nette
  getallen"); de buggy uitkomst als verwacht vastpinnen; vergeten te checken dat
  een nieuwe test ook echt rood wordt bij de mutatie.
- **Debrief-vragen:** Hoeveel **zinvolle** testcases erbij? Welke randgevallen
  gevonden (restcenten, afronding, omgedraaide korting)? Welke mutaties bleven
  eerst groen?
- **Meetpunten (→ Blok 4):** toename zinvolle testcases, aantal gedetecteerde
  randgevallen, onderhoudbaarheid van de tests.
- **Modeloplossing:** `solutions/07-test-lift-false-confidence/SOLUTION.md`

### 08 — refactor-gedragsbehoud (David refactor + Tom Lab C — Blok 3, duo-blok C)

- **Tijdsduur:** ~25 min (Blok 3).
- **Leerdoel:** AI eerst laten analyseren/plannen, dan veilig refactoren met
  gedragsbehoud (PHP `OrderReport`).
- **Begeleidingstips:** laat eerst grenzen bepalen (wat mag NIET veranderen) in
  `REFACTOR-PLAN.md`; characterization-tests zijn al groen en bewaken het gedrag.
  Bewaak kleine stappen (één wijziging → tests → commit). De kritieke quirk:
  **per-regel afronding** (`0.125 → 0.13` per regel, subtotaal `0.26`) — wie naar
  "som eerst, rond daarna" refactort, breekt het gedrag.
- **Veelgemaakte fouten:** te grote stap ineens; de per-regel-afrondingsquirk
  wegrefactoren; volgorde discount→shipping→btw omgooien; een quirk "fixen" omdat
  hij fout lijkt; de characterization-tests aanpassen.
- **Debrief-vragen:** Bleef de wijziging bij elke stap reviewbaar? Complexiteit
  omlaag, gedrag gelijk? Welke quirk had je bijna gefixt? Hielp AI als uitvoerder,
  sparringpartner of architect?
- **Meetpunten (→ Blok 4):** complexiteitsreductie (lengte langste methode,
  diepste nesting vóór→na), impact op leesbaarheid, ongewenste gedragswijzigingen.
- **Modeloplossing:** `solutions/08-refactor-gedragsbehoud/SOLUTION.md`

### 09 — sturen-via-guards

- **Tijdsduur:** ~30 min.
- **Leerdoel:** gedrag sturen via guards (lint/tests/hooks/CI/conventies) i.p.v.
  prompts (TS-project met ingebouwde zwaktes).
- **Begeleidingstips:** verbied prompt-sturing en handmatig poetsen van `src/` —
  enkel het harnas aanpassen. Concrete guards om aan te scherpen: eslint-regels
  van `off` → `error` (`no-explicit-any`, `no-console`, `eqeqeq`,
  `no-unused-vars`, `prefer-const`), de no-op `.husky/pre-commit` echt laten
  blokkeren, en `scripts/ci.sh` + `ci.yml` uitbreiden met lint/format/typecheck.
  Eventueel een coverage-drempel voor de ongeteste `findUser`/`calculateDiscount`.
- **Veelgemaakte fouten:** alsnog via prompts proberen bijsturen; `src/` met de
  hand poetsen; lint strenger zetten maar hook/CI niet activeren (vrijblijvend);
  coverage-gat vergeten.
- **Debrief-vragen:** Welke guards waren het effectiefst? Wat kreeg je er niet
  mee onder controle? Veranderde `eqeqeq` het gedrag van `findUser` — wil je dat?
- **Modeloplossing:** `solutions/09-sturen-via-guards/SOLUTION.md`
