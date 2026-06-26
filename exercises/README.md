# Workshop-oefeningen

Hands-on oefeningen voor de AI-workshop (developer advanced). Elke oefening
is een **zelfstandige starter-codebase** die je opent en waarop je meteen aan
de slag kunt. De oefeningen mergen David's 6 oefenideeën met Tom's labs A/B/C
tot één coherente set.

> Alle deelnemersmateriaal is in het Nederlands (de workshoptaal).
> Code, identifiers en comments mogen Engels zijn.

## Doel

- **Hands-on per onderdeel**: elke oefening traint bewust een andere manier om
  AI in te zetten dan "gewoon code laten schrijven".
- **Niveau-focus**: niveau 4-5 uit het Hyperact-model (Tom) = niveau 3 Agentic
  Coding (David). De AI doet stappen, **de mens bewaakt** ("humans on the loop").
- **Discerner-grens voelen**: bewust meertalig (JS/TS als huisstack/"bekend",
  Python en PHP als "minder bekend") zodat je merkt waar je AI-output nog
  zelfstandig kunt beoordelen.
- **Kwaliteit telt**: output telt pas na menselijke review + tests. Elke
  oefening wordt gemeten op tijd, kwaliteit en rework.

## De AI-rollen

De oefeningen trainen vijf verschillende manieren om AI in te zetten:

| Rol | Wat je traint |
| --- | --- |
| **Orchestrator** | Bepalen welke stappen/agents je inzet, in welke volgorde, met welke context. |
| **Discerner** | Beoordelen of AI-output correct, veilig en passend is — vooral waar je de output zelf niet meer makkelijk kunt verifiëren. |
| **Architect** | De structuur van de oplossing en de grenzen waarbinnen AI opereert ontwerpen (fullstack-blik). |
| **Mentor** | AI als coach/leermiddel gebruiken (uitleg, vragen, trade-offs) in plaats van als code-generator. |
| **Harness** | Gedrag sturen via guards (lint, tests, hooks, conventies) in plaats van via losse prompts. |

## Overzicht van de 9 oefeningen

| # | Oefening | Thema | AI-rol | Taal | Niveau |
| --- | --- | --- | --- | --- | --- |
| 01 | `01-ai-als-mentor` | AI mag enkel uitleggen/vragen stellen, geen finale code | Mentor / Discerner | PHP | 4-5 (H) / 3 (D) |
| 02 | `02-bekende-vs-onbekende-taal` | Dezelfde kata 3x, discerner-grens voelen | Discerner | TS + Python + PHP | 4-5 (H) / 3 (D) |
| 03 | `03-primm` | Bestaande code lezen via Predict-Run-Investigate-Modify-Make | Mentor | Python | 4-5 (H) / 3 (D) |
| 04 | `04-spec-driven-feature` | Eerst spec schrijven, AI zoekt gaten, dan bouwen | Architect | TS/Node | 4-5 (H) / 3 (D) |
| 05 | `05-fullstack-feature-slice` | Kleine feature end-to-end, buiten je eigen laag | Architect | React/TS + PHP/Python API | 4-5 (H) / 3 (D) |
| 06 | `06-bugfix-accelerator` | Reproduceerbare bug → oorzaken/fixes → regressietests (Tom Lab A) | Orchestrator | Python/Flask | 4-5 (H) / 3 (D) |
| 07 | `07-test-lift-false-confidence` | Zwakke tests → edge cases → groene-maar-betekenisloze tests detecteren (Tom Lab B) | Discerner | TS | 4-5 (H) / 3 (D) |
| 08 | `08-refactor-gedragsbehoud` | Eerst analyseren/plannen, dan refactoren met characterization-tests (Tom Lab C) | Orchestrator / Architect | PHP | 4-5 (H) / 3 (D) |
| 09 | `09-sturen-via-guards` | Agent enkel via guards bijsturen, niet via prompts | Harness | TS | 4-5 (H) / 3 (D) |

Legenda niveau: **(H)** = Hyperact 7-niveaumodel (Tom), **(D)** = David's
4-niveaumodel (Agentic Coding). Niveau 4-5 (Hyperact) valt binnen niveau 3
(David): AI voert stappen uit, de mens bewaakt met vaste checks en teamregels.

## Mapping: David's oefenideeën + Tom's labs → de 9 oefeningen

| Bron (David / Tom) | → | Oefening |
| --- | --- | --- |
| David — AI als mentor, niet als uitvoerder | → | 01 ai-als-mentor |
| David — Bekende vs. onbekende taal | → | 02 bekende-vs-onbekende-taal |
| David — PRIMM met AI | → | 03 primm |
| David — Spec-driven feature bouwen | → | 04 spec-driven-feature |
| David — Fullstack feature slice | → | 05 fullstack-feature-slice |
| Tom — Lab A: Bugfix accelerator | → | 06 bugfix-accelerator |
| Tom — Lab B: Test lift bij bestaande code | → | 07 test-lift-false-confidence |
| David — Refactor met agent-sturing **+** Tom — Lab C: Refactor met gedragsbehoud | → | 08 refactor-gedragsbehoud |
| David — Sturen via guards, niet via prompts | → | 09 sturen-via-guards |

> Tom's labs A/B/C komen samen overeen met oefeningen **06 + 07 + 08**. David's
> refactor-idee en Tom's Lab C zijn bewust samengevoegd in oefening 08.

## Mapstructuur

```text
exercises/
  README.md                       # dit bestand: index + leeswijzer
  Dockerfile                       # polyglot image (Node + Python + PHP)
  docker-compose.yml               # services: workshop + ex05 (poorten 5000/5173)
  Makefile                         # make pull/shell/test/lint/up-05
  .devcontainer/                   # "Reopen in Container" voor Cursor/VS Code
  TEMPLATE/                        # scaffold + contract voor elke oefening
  _setup/                          # opstart-uitleg, toolcheck + Docker-scripts
  01-ai-als-mentor/
  02-bekende-vs-onbekende-taal/
  ...
  09-sturen-via-guards/
```

Elke oefenmap **01-09 is zelfstandig**: eigen `src/`, `tests/`,
dependency-bestand en guards. Daardoor kan elke map later los naar een **eigen
repository** worden afgesplitst zonder afhankelijkheden op de rest van de
monorepo. De gedeelde afspraken staan in [`TEMPLATE/CONVENTIONS.md`](TEMPLATE/CONVENTIONS.md).

## Leeswijzer / hoe starten

1. **Setup eerst** — zie [`_setup/README.md`](_setup/README.md). **Aanbevolen:**
   gebruik Docker (devcontainer of `make`/`docker compose`) zodat je niets
   lokaal hoeft te installeren — haal vooraf de image op met
   `docker pull ghcr.io/codana-agency/ai-workshop-exercises:latest`. Liever
   lokaal? Draai dan `_setup/check-tools.sh` om Node, Python en PHP te
   controleren.
2. **Kies een oefening** — open de map van de oefening en lees de `README.md`
   (de oefenfiche). Die bevat doel, AI-rol, stappen en de regels rond "wat AI
   wel/niet mag".
3. **Werk in duo's** — output telt pas na review + groene tests.

## Koppeling aan de workshop

- **Blok 3 (75 min, hands-on in duo's)** gebruikt standaard **06 + 07 + 08**
  (= Tom's labs A/B/C), met wissel per oefenblok.
- **Blok 4 (30 min, vergelijking & kalibratie)** vergelijkt aanpak, fouten en
  winst per duo.
- De overige oefeningen (**01-05, 09**) vormen de "experimenteer-bibliotheek per
  onderdeel" voor zelfstandig oefenen en latere sessies.

## Voor downstream agents

Bouw je een nieuwe oefening (01-09)? Kopieer dan `TEMPLATE/` en volg
**exact** de structuur in `TEMPLATE/README.md` (de oefenfiche) en de afspraken
in `TEMPLATE/CONVENTIONS.md` (mapstructuur + per-taal guards). Plaats nooit een
modeloplossing in de oefenmap zelf.
