# 04-spec-driven-feature

> **Oefenfiche.** Lees deze fiche volledig vóór je begint.

## Onderdeel / Thema

Spec-driven ontwikkelen: **eerst een spec schrijven, AI de gaten erin laten
zoeken, en pas daarna laten bouwen** tot de acceptance-tests groen zijn. Je
stuurt via een ontwerp, niet via losse "bouw dit even"-prompts.

## AI-rol & niveau

- **AI-rol:** architect (met een vleugje discerner bij het nalezen van je spec)
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** een feature vanuit een expliciete specificatie aansturen:
  je denkt het gedrag + de randgevallen vooraf uit, gebruikt AI om je spec te
  challengen, en laat de implementatie pas los als het doel scherp is.

## Geschatte tijd

± 30 min. (richtlijn voor één duo)

## Context

Je krijgt een **lege feature**: een prijs-/kortingscalculator
(`calculatePrice`) waarvan alleen de types en de signatuur bestaan. De functie
gooit nu bewust `not implemented`. Daarnaast staat er een
**acceptance-test-harness** klaar die **rood** is: de tests beschrijven het
gewenste eindgedrag, maar er is nog niets dat ze groen maakt.

Dit is een veelvoorkomende realiteit: je krijgt een vage vraag ("bouw een
kortingsberekening") en moet die zelf scherp krijgen vóór je code genereert.
Codana-specifieke tari/kortingsregels kunnen later in `SPEC.md` worden
ingeplugd; de starter is nu generiek-realistisch.

## Leerdoel

- Je kunt een korte, toetsbare spec schrijven
  (doel/scope/gedrag/randgevallen/constraints/acceptance/testverwachtingen).
- Je kunt AI inzetten om **gaten en ambiguïteiten in je spec** te vinden vóór
  het bouwen, en het verschil voelen met meteen code laten genereren.

## Opdracht in stappen

1. Lees de starter: `src/pricing.ts` + `src/types.ts` en de rode tests in
   `tests/pricing.acceptance.test.ts`. Draai `npm test` en bevestig dat alles
   rood staat (`not implemented`).
2. **Schrijf eerst de spec.** Vul `SPEC.md` in. Beschrijf gedrag én
   randgevallen (afronding, kortingen stapelen, ongeldige input, lege order ...)
   zonder al naar de testverwachtingen te gluren.
3. **Laat AI je spec challengen.** Vraag de AI expliciet: "welke gevallen,
   ambiguïteiten of tegenstrijdigheden mis ik?" Verwerk de zinvolle opmerkingen
   in `SPEC.md`. (De AI mag hier nog **geen** implementatie schrijven.)
4. **Laat nu pas bouwen.** Laat de AI `src/pricing.ts` implementeren op basis
   van je spec, in kleine stappen, en draai telkens `npm test`.
5. **Klaar** wanneer alle acceptance-tests groen zijn, `npm run lint` schoon is,
   en jullie de oplossing samen hebben gereviewd tegen de spec.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- Je spec nalezen, gaten/ambiguïteiten/tegenstrijdigheden benoemen, vragen
  stellen, randgevallen voorstellen.
- Na een goedgekeurde spec de implementatie schrijven, stap voor stap.
- Refactor- en leesbaarheidssuggesties geven.

**NIET:**

- De spec voor je schrijven vóór jij zelf een eerste versie hebt gemaakt.
- De acceptance-tests in `tests/` aanpassen, verzwakken of verwijderen om ze
  "groen" te krijgen.
- Bouwen vóór de spec scherp is (geen "sla stap 2-3 maar over").

## Randvoorwaarden & guards

- **Dependency-bestand:** `package.json` (npm).
- **Lint/format:** ESLint (+ `typescript-eslint`) en Prettier (`npm run lint`,
  `npm run format`).
- **Test-runner:** Vitest (`npm test`).
- **Hooks/CI (optioneel):** n.v.t. in deze oefening.
- **Niet aanraken:** `tests/pricing.acceptance.test.ts` legt het gewenste
  eindgedrag vast en mag **niet** gewijzigd worden. Eigen, extra tests
  toevoegen mag wel.

## Reflectievragen

- Welke randgevallen ontdekte je pas doordat je de spec moest opschrijven?
- Welke gaten vond de AI die jij gemist had — en welke "gaten" waren ruis?
- Voelde het bouwen anders aan mét een scherpe spec dan zonder?
- Hoe verhield je spec zich tot de meegeleverde acceptance-tests?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** tijd vanaf start tot alle
  acceptance-tests groen.
- **Kwaliteit:** dekt je spec de randgevallen die de tests afdwingen? Is de
  implementatie leesbaar en lint-schoon?
- **Aantal rework-iteraties:** hoeveel review-/fixrondes tot alles groen + akkoord.

## Verder experimenteren

- Voeg een randgeval toe aan `SPEC.md` (bv. een tweede promocode of een andere
  afrondingsregel), schrijf er zelf een test voor, en laat AI het bouwen.
- Draai de volgorde om bij een tweede mini-feature: bouw eerst zonder spec en
  vergelijk de hoeveelheid rework met de spec-driven aanpak.
