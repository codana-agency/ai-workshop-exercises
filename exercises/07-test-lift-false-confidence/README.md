# 07-test-lift-false-confidence

> **Oefenfiche.** Lees deze fiche volledig vóór je begint. Dit is **Tom's Lab B**.

## Onderdeel / Thema

Test lift bij bestaande code: een kwetsbare module heeft lage, zwakke
testdekking. Je laat AI **edge cases voorstellen**, houdt enkel de
**betekenisvolle** tests, en leert **"groene maar betekenisloze" tests**
herkennen (false confidence) met een lichtgewicht mutatiecheck.

## AI-rol & niveau

- **AI-rol:** discerner
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** AI-gegenereerde tests **beoordelen** in plaats van blind
  vertrouwen op "groen". Je leert dat testdekking en een groene suite niet
  hetzelfde zijn als betekenisvolle tests.

## Geschatte tijd

± 25 min. (richtlijn voor één duo)

## Context

Je krijgt een kleine `money`-module (`src/money.ts`) met functies om bedragen
af te ronden, naar centen te converteren, een rekening te splitsen en een
korting toe te passen. De module "werkt" voor de alledaagse gevallen die het
team tot nu toe geprobeerd heeft, en de meegeleverde tests in `tests/` staan
**groen**.

Toch zit er **minstens één latente randgeval-bug** in. De bestaande tests zijn
bewust zwak: ze gebruiken enkel "nette" getallen en geven daardoor een vals
gevoel van vertrouwen. Dit type module (geld, afronding, verdelen) is een
klassieke bron van subtiele fouten. Codana-specifieke berekeningen kunnen later
worden ingeplugd; de starter is nu generiek-realistisch.

## Leerdoel

- Je kunt AI gericht edge cases laten genereren en daaruit de **betekenisvolle**
  tests selecteren (en de ruis weggooien).
- Je kunt **false confidence** herkennen: een groene suite die de echte bug niet
  vangt, en dat aantonen met een mutatiecheck.

## Opdracht in stappen

1. Lees `src/money.ts` en `tests/money.test.ts`. Draai `npm test` en bevestig
   dat alles **groen** staat. Draai eventueel `npm test -- --coverage` en merk
   op dat hoge dekking ≠ goede tests.
2. **Laat AI edge cases voorstellen** voor elke functie (afronding op halve
   cent, niet-deelbare bedragen, 0%/100% korting, negatieve of niet-gehele
   input ...). Laat de AI uitleggen *waarom* elk geval interessant is.
3. **Selecteer en schrijf** enkel de betekenisvolle tests. Sommige zullen nu
   **rood** worden: ze leggen de latente bug bloot. Los daarna de code in
   `src/money.ts` op zodat het juiste gedrag klopt.
4. **Verifieer met `MUTATIONS.md`.** Pas de mutaties één voor één toe en
   controleer dat je tests **rood** worden. Blijft het groen? Dan mist er nog een
   betekenisvolle test.
5. **Klaar** wanneer: de echte bug gefixt is, je tests elke mutatie uit
   `MUTATIONS.md` "doden", `npm run lint` schoon is, en jullie samen hebben
   gereviewd welke tests echt waarde toevoegen.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- Edge cases en testideeën voorstellen, met motivatie per geval.
- Helpen de latente bug te lokaliseren en een fix voorstellen.
- Tests herschrijven voor leesbaarheid.

**NIET:**

- Tests genereren die jij klakkeloos overneemt zonder ze te beoordelen.
- Een test "groen maken" door de assertie te verzwakken of het verwachte gedrag
  aan de (foute) implementatie aan te passen.
- De mutaties in `MUTATIONS.md` omzeilen.

## Randvoorwaarden & guards

- **Dependency-bestand:** `package.json` (npm).
- **Lint/format:** ESLint (+ `typescript-eslint`) en Prettier (`npm run lint`,
  `npm run format`).
- **Test-runner:** Vitest (`npm test`, met optionele v8-coverage).
- **Hooks/CI (optioneel):** n.v.t. in deze oefening.
- **Niet aanraken:** `MUTATIONS.md` is je verificatie-instrument en hoort niet
  aangepast te worden om "te slagen". De bestaande zwakke tests mag je wel
  vervangen door betere.

## Reflectievragen

- Welke edge cases van de AI waren echt waardevol, en welke waren ruis?
- Hoeveel tests bleven groen terwijl je de code muteerde? Wat zegt dat?
- Gaf de coverage-score je een terecht of een vals gevoel van vertrouwen?
- Hoe zou je dit in je eigen codebase systematisch aanpakken (bv. Stryker)?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** tijd tot de latente bug gefixt is én
  de tests de mutaties vangen.
- **Kwaliteit:** hoeveel mutaties uit `MUTATIONS.md` worden "gedood" door je
  tests? (hoe meer, hoe beter)
- **Aantal rework-iteraties:** hoeveel review-/fixrondes tot alles groen +
  akkoord.

## Verder experimenteren

- Zet **StrykerJS** lokaal op en vergelijk de mutation score vóór en ná je
  test-lift.
- Voeg zelf een nieuwe functie met een subtiel randgeval toe en laat een ander
  duo de zwakke plek vinden.
