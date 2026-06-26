# AI Workshop Exercises

Materiaal voor de **developer advanced** AI-workshop: presentatieslides plus negen
hands-on oefeningen waarin je AI bewust inzet als mentor, discerner, architect,
orchestrator of harness — niet alleen als code-generator.

> Deelnemersmateriaal is in het **Nederlands**. Code, identifiers en comments mogen
> Engels zijn.

## Wat zit erin?

| Map | Inhoud |
| --- | --- |
| [`exercises/`](exercises/) | Negen zelfstandige starter-codebases (01–09), Docker-setup, devcontainer en Makefile |
| [`slides/zinderlabs/`](slides/zinderlabs/) | Presentatiedeck *Engineering in the Age of AI* (HTML, offline te openen in de browser) |

## Snel starten (deelnemers)

1. **Clone** deze repository.
2. **Setup** — volg [`exercises/_setup/README.md`](exercises/_setup/README.md).
   **Aanbevolen:** Docker, zodat je niets lokaal hoeft te installeren:

   ```bash
   docker pull ghcr.io/codana-agency/ai-workshop-exercises:latest
   ```

   Open daarna `exercises/` in Cursor/VS Code en kies **Reopen in Container**, of
   gebruik `make` / `docker compose` vanuit `exercises/`.
3. **Kies een oefening** — open de map (bijv. `exercises/06-bugfix-accelerator/`)
   en lees de `README.md` (de oefenfiche).
4. **Werk in duo's** — output telt pas na menselijke review + groene tests.

Volledige index, AI-rollen en leeswijzer: [`exercises/README.md`](exercises/README.md).

## Presentatie

Open [`slides/zinderlabs/AI Dev Deck.html`](slides/zinderlabs/AI%20Dev%20Deck.html) in
een browser. Navigatie: pijltjestoetsen of spatie. Geen buildstap nodig.

## De negen oefeningen (kort)

| # | Oefening | AI-rol |
| --- | --- | --- |
| 01 | [`01-ai-als-mentor`](exercises/01-ai-als-mentor/) | Mentor / Discerner |
| 02 | [`02-bekende-vs-onbekende-taal`](exercises/02-bekende-vs-onbekende-taal/) | Discerner |
| 03 | [`03-primm`](exercises/03-primm/) | Mentor |
| 04 | [`04-spec-driven-feature`](exercises/04-spec-driven-feature/) | Architect |
| 05 | [`05-fullstack-feature-slice`](exercises/05-fullstack-feature-slice/) | Architect |
| 06 | [`06-bugfix-accelerator`](exercises/06-bugfix-accelerator/) | Orchestrator |
| 07 | [`07-test-lift-false-confidence`](exercises/07-test-lift-false-confidence/) | Discerner |
| 08 | [`08-refactor-gedragsbehoud`](exercises/08-refactor-gedragsbehoud/) | Orchestrator / Architect |
| 09 | [`09-sturen-via-guards`](exercises/09-sturen-via-guards/) | Harness |

**Standaard live labs (Blok 3):** 06, 07 en 08 (~25 min per duo-blok). De overige
oefeningen vormen een experimenteer-bibliotheek voor latere sessies.

## Repository-structuur

```text
.
├── README.md                 # dit bestand
├── exercises/                # oefeningen, Docker, setup
│   ├── 01-ai-als-mentor/ … 09-sturen-via-guards/
│   ├── _setup/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── Makefile
├── slides/
│   └── zinderlabs/           # presentatiedeck
└── .github/workflows/        # CI: bouwt en pusht de GHCR-image
```

## Docker-image (maintainers)

Bij elke push naar `main` die `exercises/**` raakt, bouwt GitHub Actions de
polyglot image (Node.js, Python, PHP + alle oefening-dependencies) en publiceert
die op GHCR:

`ghcr.io/codana-agency/ai-workshop-exercises:latest`

Zie [`.github/workflows/build-exercises-image.yml`](.github/workflows/build-exercises-image.yml).

## Licentie & contact

Onderdeel van het Zinderlabs / Codana AI-workshopprogramma. Vragen over gebruik
of facilitatie: neem contact op via [Codana Agency](https://github.com/codana-agency).
