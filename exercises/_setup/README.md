# Setup — snel starten

Er zijn twee manieren om te starten. **Docker is de aanbevolen weg**: dan hoef
je niets lokaal te installeren behalve Docker, en werkt alles identiek op
Windows, Linux en macOS. De lokale installatie blijft beschikbaar als fallback.

---

## Aanbevolen: Docker (geen taalinstallatie nodig)

Eén vooraf gebouwde image draait op de laatste stabiele toolchains
(Node.js 24 LTS, Python 3.14, PHP 8.5 + Composer) én bevat alle dependencies van
de oefeningen (offline gebakken). Je hebt enkel
[Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows/macOS)
of Docker Engine (Linux) nodig.

**Vooraf (1x, met internet):** haal de image op zodat de dag zelf geen netwerk
nodig is.

```bash
docker pull ghcr.io/codana-agency/ai-workshop-exercises:latest
```

> De image is **publiek** op GHCR: je hoeft niet in te loggen, gewoon pullen.
> De image wordt automatisch (her)gebouwd door GitHub Actions bij elke push naar
> `main`.

### Optie A — Devcontainer (Cursor / VS Code)

1. Open de map `exercises/` in Cursor of VS Code.
2. Kies **"Reopen in Container"** (extensie *Dev Containers*).
3. Klaar: alle talen en dependencies staan klaar in de container. Open een
   terminal en draai bijvoorbeeld `cd 06-bugfix-accelerator && pytest`.

### Optie B — Docker Compose + Makefile (CLI)

Vanuit de map `exercises/`:

```bash
make pull            # haal de image op (aanbevolen, 1x vooraf)
make shell           # shell met alle talen klaar
make test EX=06      # draai de tests van oefening 06
make lint EX=01      # draai de linter van oefening 01
make up-05           # start oefening 05 (API :5000 + frontend :5173)
make down            # stop en ruim op
```

Geen `make`? Gebruik dan rechtstreeks Docker Compose:

```bash
docker compose run --rm workshop bash
docker compose run --rm workshop _setup/run.sh test 06
docker compose run --service-ports --rm ex05   # oefening 05 met poorten
```

> **Oefening 05** draait twee servers: de Flask-API op **5000** en de
> Vite-frontend op **5173** (die `/api` doorstuurt naar 5000). `make up-05`
> publiceert beide poorten; open daarna <http://localhost:5173>.

> Dependencies worden bij de eerste start automatisch en **offline** klaargezet
> (gekopieerd uit de image). Python heeft geen install nodig (gedeelde venv).
> Wil je de image zelf bouwen i.p.v. pullen: `make build`.

---

## Fallback: lokale installatie

Zorg dat je lokale omgeving klaar is **vóór** de workshop, zodat je geen
workshoptijd verliest. De oefeningen zijn meertalig; je hebt afhankelijk van de
gekozen oefening Node, Python en/of PHP nodig.

## Vereisten per taal

De Docker-image gebruikt de laatste stabiele versies (Node.js 24, Python 3.14,
PHP 8.5). Werk je lokaal, dan volstaan deze minima (of recenter):

| Taal | Minimumversie | Gebruikt voor | Toolcheck |
| --- | --- | --- | --- |
| **Node.js + npm** | Node **22+** (image: 24) | TS-oefeningen (04, 07, 09), frontend van 05, kata 02 | `node -v`, `npm -v` |
| **Python** | **3.12+** (image: 3.14) | 03, 06, kata 02, optioneel API van 05 | `python3 --version` |
| **PHP** | **8.3+** (image: 8.5) | 01, 08, kata 02, optioneel API van 05 | `php --version` |

> Je hoeft niet alle talen te installeren als je maar een deel van de oefeningen
> doet, maar voor de volledige set zijn alle drie nodig.

## Toolcheck draaien

Draai het meegeleverde script om in één keer te controleren of alles aanwezig is
en de juiste versie heeft:

```bash
cd exercises/_setup
chmod +x check-tools.sh   # eenmalig, indien nog niet uitvoerbaar
./check-tools.sh
```

- **Groene** regels = OK.
- **Rode** regels = ontbreekt of versie te laag. Het script eindigt dan met een
  niet-nul exitcode en een korte samenvatting van wat te installeren.

## Installatietips

- **Node 22+ (bij voorkeur 24 LTS):** via [nvm](https://github.com/nvm-sh/nvm)
  (`nvm install 24`) of de officiële installer / je package manager.
- **Python 3.12+ (bij voorkeur 3.14):** via [pyenv](https://github.com/pyenv/pyenv),
  `brew`, of de officiële installer.
- **PHP 8.3+ (bij voorkeur 8.5):** via `brew install php` (macOS), je
  distro-package manager (Linux), of een kant-en-klare stack.

## Per oefening: dependencies installeren

Elke oefenmap is een zelfstandig project. Installeer dependencies pas wanneer je
aan die oefening begint, vanuit de oefenmap zelf:

- **TS/Node:** `npm install`
- **Python:** `pip install -r requirements.txt` of `pip install -e .` (bij `pyproject.toml`),
  bij voorkeur in een virtuele omgeving (`python3 -m venv .venv && source .venv/bin/activate`)
- **PHP:** `composer install`

## Welke weg kies je?

- **Docker (aanbevolen):** geen taalinstallatie, identiek op elk OS, offline op
  de dag zelf. Zie bovenaan. De devcontainer staat klaar in
  [`.devcontainer/devcontainer.json`](../.devcontainer/devcontainer.json).
- **Lokaal:** alleen als je geen Docker kunt of wilt gebruiken. Draai dan
  `check-tools.sh` en installeer per oefening zoals hierboven beschreven.
