# <NN-naam-van-de-oefening>

> **Oefenfiche.** Dit is de vaste structuur die **elke** oefening volgt. Kopieer
> deze map (`TEMPLATE/`) naar `exercises/<NN-naam>/` en vul elke sectie hieronder
> in. Verwijder geen kopjes: laat een sectie die niet van toepassing is staan met
> de notitie _"n.v.t."_. Placeholders staan tussen `< >`.

## Onderdeel / Thema

<Welk workshop-onderdeel traint deze oefening? Korte themazin, bv. "AI als mentor
in plaats van uitvoerder".>

## AI-rol & niveau

- **AI-rol:** <orchestrator | discerner | architect | mentor | harness>
- **Niveau:** <4-5 (Hyperact) / 3 (David Agentic Coding)>
- **Wat dit traint:** <1-2 zinnen over de specifieke vaardigheid>

## Geschatte tijd

<bv. 25 min. (richtlijn voor één duo)>

## Context

<Korte achtergrond: in welke (generiek-realistische) situatie speelt dit? Welke
codebase/feature krijg je? Waarom is dit relevant voor het dagelijks werk?
Vermeld hier ook waar Codana-specifieke context later kan worden ingeplugd.>

## Leerdoel

<Eén of twee concrete leerdoelen. Wat kun je na deze oefening dat je ervoor niet
kon? Sluit aan op de AI-rol hierboven.>

## Opdracht in stappen

1. <Stap 1 — bv. lees de starter-code en de tests in `src/` en `tests/`.>
2. <Stap 2 — ...>
3. <Stap 3 — ...>
4. <Laatste stap — wanneer ben je klaar? (alle tests groen + review).>

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- <bv. uitleg geven, vragen stellen, trade-offs benoemen, edge cases voorstellen>
- <...>

**NIET:**

- <bv. finale code schrijven, de tests aanpassen, de guards omzeilen>
- <...>

## Randvoorwaarden & guards

<Welke guards staan klaar en moeten groen blijven? Verwijs naar de concrete
config in deze map. Per taal (zie `CONVENTIONS.md`):>

- **Dependency-bestand:** <package.json | pyproject.toml/requirements.txt | composer.json>
- **Lint/format:** <eslint+prettier | ruff | phpcs (PSR-12)>
- **Test-runner:** <vitest/jest | pytest | phpunit>
- **Hooks/CI (optioneel):** <bv. husky pre-commit, of n.v.t.>
- **Niet aanraken:** <welke bestanden/tests leggen het gewenste eindgedrag vast
  en mogen niet gewijzigd worden?>

## Reflectievragen

- <bv. Kon je de AI-output echt beoordelen? Waar werd je onzeker?>
- <bv. Wat begreep je beter dan wanneer je de code meteen had laten genereren?>
- <bv. Welke guard/aanpak bleek het effectiefst?>

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** <hoe meet je dit hier?>
- **Kwaliteit:** <bv. testdekking, leesbaarheid, voldoet aan spec — hoe beoordeel je dit?>
- **Aantal rework-iteraties:** <aantal review-/fixrondes tot alles groen + akkoord>

## Verder experimenteren

<Optionele uitbreidingen voor wie snel klaar is: extra edge case, andere taal,
guard strenger zetten, AI-rol omdraaien, enz.>
