# 08-refactor-gedragsbehoud

> **Oefenfiche.** Volg de stappen hieronder. In deze oefening laat je AI eerst
> **analyseren en plannen** (orchestrator/architect) en refactor je daarna in
> kleine, verifieerbare stappen met **gedragsbehoud**.

## Onderdeel / Thema

Een rommelige maar **stabiele** module veilig refactoren. Eerst AI laten
analyseren en een stappenplan laten voorstellen (mét grenzen: wat mag NIET
veranderen), daarna in kleine stappen refactoren met characterization-tests
ertussen zodat het gedrag aantoonbaar gelijk blijft.

## AI-rol & niveau

- **AI-rol:** orchestrator / architect
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** een refactor opdelen in veilige stappen, grenzen
  vastleggen, en AI-stappen bewaken met tests in plaats van blind vertrouwen.

## Geschatte tijd

30 min. (richtlijn voor één duo)

## Context

`src/OrderReport.php` bouwt een tekstuele orderbon uit een ruwe order-array
(regels, klantkorting, verzending, btw, loyaliteitspunten). De code **werkt** en
draait in "productie": downstream systemen verwachten exact deze uitvoer. Maar de
code is bewust rommelig — één lange methode, diepe nesting, duplicatie, slechte
namen, magische getallen en door elkaar lopende verantwoordelijkheden.

In `tests/` staan **characterization-tests** die het huidige gedrag vastleggen
(inclusief eigenaardigheden zoals per-regel afronding). Ze staan **groen** op de
onaangeraakte code. Dit is een generiek-realistisch voorbeeld; Codana-specifieke
legacy-code kan hier later worden ingeplugd.

## Leerdoel

- Je kunt een refactor sturen als orchestrator: eerst analyseren/plannen en
  grenzen bepalen, dan in kleine stappen uitvoeren.
- Je kunt met characterization-tests bewijzen dat gedrag behouden blijft, en je
  herkent wanneer een "verbetering" stiekem het gedrag wijzigt.

## Opdracht in stappen

1. Lees `src/OrderReport.php` en de tests in `tests/`. Draai `composer test` en
   bevestig dat alle characterization-tests **groen** zijn (dit is je baseline).
2. **Orchestreer eerst, code later:** laat AI de module analyseren en de
   code-smells benoemen, en laat AI een geordend stappenplan voorstellen. Vul
   `REFACTOR-PLAN.md` in — inclusief de grenzen ("wat mag NIET veranderen").
3. Refactor in **kleine, reviewbare stappen**. Na elke stap: `composer test`
   draaien. Blijft alles groen → door (en commit). Wordt iets rood → stap
   terugdraaien of verkleinen.
4. Houd de publieke API en de exacte uitvoer gelijk; verbeter alleen de
   *interne* structuur (namen, opsplitsing, nesting, duplicatie).
5. Klaar wanneer: alle characterization-tests nog steeds groen, `composer lint`
   groen, en je meetpunten (zie onder) zijn ingevuld.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: AI doet stappen, jij bewaakt met tests.

**WEL:**

- De code analyseren, smells benoemen en een geordend, klein-stappig plan
  voorstellen (orchestrator).
- Per stap een concrete, kleine refactor uitvoeren die jij reviewt.
- Alternatieve structuren en trade-offs voorstellen (bv. methodes extraheren,
  een waardeobject introduceren).

**NIET:**

- De characterization-tests aanpassen, verzwakken of verwijderen.
- Het waarneembare gedrag of de publieke signatuur wijzigen ("opruimen" dat
  stiekem uitvoer verandert).
- Meerdere stappen tegelijk doen zonder tussentijds de tests te draaien.

## Randvoorwaarden & guards

- **Dependency-bestand:** `composer.json`
- **Lint/format:** `phpcs` (PSR-12) via `phpcs.xml.dist` — `composer lint`
  (autofix: `composer lint:fix`)
- **Test-runner:** `phpunit` via `phpunit.xml` — `composer test`
- **Hooks/CI (optioneel):** n.v.t.
- **Niet aanraken:** alle bestanden in `tests/` leggen het gewenste eindgedrag
  (= het huidige gedrag) vast en mogen **niet** gewijzigd worden. Je werkt
  uitsluitend in `src/` en je vult `REFACTOR-PLAN.md` in.

## Reflectievragen

- Hielp het om AI éérst te laten analyseren/plannen i.p.v. meteen te laten
  refactoren? Wat leverde dat op?
- Op welk moment merkte je (door een test) dat een wijziging het gedrag dreigde
  te veranderen? Hoe snel zag je dat?
- Welke stap was achteraf te groot? Hoe had je hem kleiner gemaakt?
- Vertrouwde je de AI-output meer of minder nu er characterization-tests onder
  lagen?

## Meetpunten

Noteer in `REFACTOR-PLAN.md` en bespreek kort in je duo:

- **Tijd tot eerste werkende oplossing:** tijd tot een eerste afgeronde,
  groen-blijvende refactorstap.
- **Kwaliteit:** complexiteitsreductie (lengte langste methode, diepste nesting)
  en leesbaarheid (namen/verantwoordelijkheden), met alle tests groen + lint
  groen.
- **Aantal rework-iteraties:** aantal keer dat een stap rood werd of moest
  worden teruggedraaid/verkleind (= ongewenste gedragswijzigingen vroeg
  gevangen).

## Verder experimenteren

- Voeg eerst een ontbrekende characterization-test toe voor een randgeval dat je
  nu nog niet gedekt vindt, en refactor daarna pas verder.
- Introduceer een waardeobject (bv. `Money`) zonder de uitvoer te wijzigen.
- Draai de rol om: laat AI de refactor uitvoeren terwijl jij enkel de guards en
  het stappenplan bewaakt (link naar oefening 09).
