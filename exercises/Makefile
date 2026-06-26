# Convenience wrapper around Docker for the workshop exercises.
# Run from the exercises/ directory. Requires only Docker.
#
#   make pull            # haal de vooraf gebouwde image op (aanbevolen)
#   make shell           # open een shell met alle talen klaar
#   make test EX=06      # draai de tests van oefening 06
#   make lint EX=01      # draai de linter van oefening 01
#   make up-05           # start oefening 05 (API :5000 + frontend :5173)
#   make down            # stop en ruim containers/volumes op
#   make build           # bouw de image lokaal (i.p.v. pull)

IMAGE   ?= ghcr.io/codana-agency/ai-workshop-exercises:latest
COMPOSE ?= docker compose
RUN      = $(COMPOSE) run --rm workshop

export WORKSHOP_IMAGE = $(IMAGE)

.PHONY: pull build provision shell test lint up-05 down check

pull:
	docker pull $(IMAGE)

build:
	docker build -t $(IMAGE) .

provision:
	$(RUN) bash _setup/install-all.sh

shell:
	$(RUN) bash

test:
	@[ -n "$(EX)" ] || { echo "Gebruik: make test EX=04"; exit 1; }
	$(RUN) bash _setup/run.sh test $(EX)

lint:
	@[ -n "$(EX)" ] || { echo "Gebruik: make lint EX=01"; exit 1; }
	$(RUN) bash _setup/run.sh lint $(EX)

up-05:
	$(COMPOSE) run --service-ports --rm ex05

down:
	$(COMPOSE) down --volumes

check:
	$(COMPOSE) config >/dev/null && echo "docker-compose.yml OK"
