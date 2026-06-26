# 01-ai-als-mentor

> **Oefenfiche.** Volg de stappen hieronder. In deze oefening gebruik je AI
> bewust als **mentor**, niet als code-generator.

## Onderdeel / Thema

AI als mentor in plaats van uitvoerder. Je lost een kleine, subtiele taak
**zelf** op (een slug-generator), terwijl AI je enkel coacht: uitleg, vragen,
hints en trade-offs — maar geen finale code.

## AI-rol & niveau

- **AI-rol:** mentor (met een vleugje discerner — jij beoordeelt elke hint)
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** je conceptuele begrip en je vermogen om AI als
  sparringpartner in te zetten zonder de denkstappen uit te besteden.

## Geschatte tijd

25 min. (richtlijn voor één duo)

## Context

Je krijgt een functie-stub `Slugifier::slugify()` die een vrije titel moet
omzetten naar een URL-veilige "slug" (bv. `"Café Olé"` → `"cafe-ole"`). Klinkt
simpel, maar het zit vol subtiele randgevallen: hoofdletters, scheidingstekens
die samenvallen, het transliterereren van een handvol accenttekens, het trimmen
van scheidingstekens en een maximumlengte die niet op een koppelteken mag
eindigen.

De volledige specificatie staat in de tests (`tests/SlugifierTest.php`). Dat is
bewust: jij leest de spec, jij bouwt de oplossing. Dit is een generiek-realistisch
voorbeeld; Codana-specifieke context (bv. echte URL-conventies) kan hier later
ingeplugd worden.

## Leerdoel

- Je kunt een subtiele specificatie zelf vertalen naar correcte code, en je
  gebruikt AI om je begrip te vergroten in plaats van het werk over te nemen.
- Je voelt het verschil tussen "AI iets laten uitleggen" en "AI het laten
  oplossen", en je merkt wat je daardoor zelf beter begrijpt.

## Opdracht in stappen

1. Lees de starter-code in `src/Slugifier.php` en de volledige specificatie in
   `tests/SlugifierTest.php`. De tests zijn je contract.
2. Draai de tests één keer (rood) om te zien welk gedrag nog ontbreekt:
   `composer test`.
3. Bespreek met de AI — **alleen als mentor** — wat een slug is, welke
   randgevallen er zijn en welke trade-offs spelen (bv. accenten transliteren
   vs. verwijderen, lengte afkappen zonder op een `-` te eindigen). Laat de AI
   géén code schrijven.
4. Implementeer `slugify()` **zelf**, regel voor regel, tot alle tests groen
   zijn. Vervang de `// EXERCISE`-markering door je eigen implementatie.
5. Klaar wanneer: alle tests groen (`composer test`), de lint groen
   (`composer lint`), en je je oplossing in eigen woorden kunt uitleggen.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.
> **AI mag geen finale code schrijven; enkel uitleg, hints, vragen en trade-offs.**

**WEL:**

- Concepten uitleggen (wat is een slug, wat is transliteratie, wat is een
  "greedy" vervanging).
- Verhelderende vragen stellen en je naar randgevallen laten zoeken.
- Trade-offs en alternatieve aanpakken benoemen (regex vs. handmatig parsen,
  `iconv` vs. een eigen tekenmap, afkappen op woord- vs. tekengrens).
- Een hint geven over wáár je moet kijken als een test faalt, zonder de regel
  voor je te schrijven.

**NIET:**

- Finale of bijna-finale code (of complete regex/fragmenten) leveren die je
  alleen nog hoeft te plakken.
- De tests aanpassen of versoepelen.
- Pseudocode geven die 1-op-1 naar de oplossing vertaalt.

## Randvoorwaarden & guards

- **Dependency-bestand:** `composer.json`
- **Lint/format:** `phpcs` (PSR-12) via `phpcs.xml.dist` — `composer lint`
  (autofix: `composer lint:fix`)
- **Test-runner:** `phpunit` via `phpunit.xml` — `composer test`
- **Hooks/CI (optioneel):** n.v.t.
- **Niet aanraken:** `tests/SlugifierTest.php` legt het gewenste eindgedrag vast
  en mag niet gewijzigd worden. Je werkt uitsluitend in `src/Slugifier.php`.

## Reflectievragen

- Kon je elke hint van de AI echt beoordelen, of nam je iets aan op vertrouwen?
  Waar werd je onzeker?
- Wat begreep je beter dan wanneer je de code meteen had laten genereren —
  bijvoorbeeld over de randgevallen of de volgorde van de bewerkingen?
- Welke vraag aan de AI leverde het meeste inzicht op, en welke leidde je af?
- Welk randgeval had je zónder de tests waarschijnlijk gemist?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** tijd tot alle tests voor het eerst
  groen zijn.
- **Kwaliteit:** alle tests groen + lint groen + kun je de oplossing zelf
  uitleggen (begrip i.p.v. plakwerk)?
- **Aantal rework-iteraties:** aantal keer dat je je implementatie moest
  herzien tot alles groen + begrepen was.

## Verder experimenteren

- Breid de specificatie uit met een extra randgeval (bv. emoji of Cyrillisch)
  en bespreek met de AI hoe je dat zou aanpakken — opnieuw zonder code te laten
  genereren.
- Doe dezelfde oefening in een taal die je minder goed kent en merk hoe je
  afhankelijkheid van de mentor verandert.
- Draai de rol om: laat de AI eerst een aanpak voorstellen en bekritiseer jij
  die kritisch (discerner) voordat je iets implementeert.
