# Polyglot workshop image on the latest stable toolchains (June 2026):
#   Node.js 24 (Active LTS) + Python 3.14 + PHP 8.5 + Composer.
# All exercise dependencies are baked in (warm/offline) so participants only
# need Docker - no local Node/Python/PHP install required.
#
# Ubuntu 24.04 is used as the base because it lets us pull the newest stable
# toolchains from their official upstreams (NodeSource, deadsnakes, Ondrej Sury).
FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

ARG NODE_MAJOR=24
ARG PYTHON_VERSION=3.14
ARG PHP_VERSION=8.5

# Base utilities (incl. add-apt-repository).
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates curl gnupg git unzip make bash software-properties-common \
 && rm -rf /var/lib/apt/lists/*

# Python (deadsnakes) - latest stable feature release.
RUN add-apt-repository -y ppa:deadsnakes/ppa \
 && apt-get update \
 && apt-get install -y --no-install-recommends \
      "python${PYTHON_VERSION}" "python${PYTHON_VERSION}-venv" \
 && rm -rf /var/lib/apt/lists/*

# PHP (Ondrej Sury) - latest stable, with the extensions Composer/PHPUnit need.
RUN add-apt-repository -y ppa:ondrej/php \
 && apt-get update \
 && apt-get install -y --no-install-recommends \
      "php${PHP_VERSION}-cli" "php${PHP_VERSION}-mbstring" "php${PHP_VERSION}-xml" \
      "php${PHP_VERSION}-zip" "php${PHP_VERSION}-curl" \
 && rm -rf /var/lib/apt/lists/* \
 && update-alternatives --set php "/usr/bin/php${PHP_VERSION}" || true

# Node.js (NodeSource) - current Active LTS, ships npm.
RUN curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash - \
 && apt-get install -y --no-install-recommends nodejs \
 && rm -rf /var/lib/apt/lists/*

# Composer (PHP dependency manager).
RUN curl -sS https://getcomposer.org/installer | php -- \
      --install-dir=/usr/local/bin --filename=composer

# Shared Python environment on PATH. The Python exercises need no per-project
# install (they rely on `pythonpath=src`), so these tools cover 03, 06, the
# api of 05 and the python kata of 02.
ENV VENV=/opt/venv
RUN "python${PYTHON_VERSION}" -m venv "$VENV"
ENV PATH="$VENV/bin:$PATH"
RUN pip install --no-cache-dir pytest ruff flask

# Warm caches so runtime provisioning is fully offline.
ENV COMPOSER_CACHE_DIR=/opt/composer-cache \
    npm_config_cache=/opt/npm-cache \
    SEED=/opt/seed/exercises

# Seed copy of the repo (not the runtime workspace - that is bind-mounted).
COPY . "$SEED"

# Bake TypeScript/Node dependencies for every TS project. --ignore-scripts
# avoids husky's prepare hook (exercise 09) failing during the image build.
RUN set -eux; \
    for d in \
      "02-bekende-vs-onbekende-taal/typescript" \
      "04-spec-driven-feature" \
      "05-fullstack-feature-slice/frontend" \
      "07-test-lift-false-confidence" \
      "09-sturen-via-guards"; do \
      (cd "$SEED/$d" && npm install --ignore-scripts --no-audit --no-fund); \
    done

# Bake PHP dependencies (PHPUnit + PHP_CodeSniffer) for every PHP project.
RUN set -eux; \
    for d in \
      "01-ai-als-mentor" \
      "02-bekende-vs-onbekende-taal/php" \
      "08-refactor-gedragsbehoud"; do \
      (cd "$SEED/$d" && composer install --no-interaction --no-progress); \
    done

# Optional: Playwright browsers for the exercise 05 e2e stub. Off by default to
# keep the image (and the workshop pull) small.
ARG INSTALL_PLAYWRIGHT=false
RUN if [ "$INSTALL_PLAYWRIGHT" = "true" ]; then \
      cd "$SEED/05-fullstack-feature-slice/frontend" && \
      npx --yes playwright install --with-deps chromium; \
    fi

# Entrypoint provisions the bind-mounted workspace from the baked seed (offline).
RUN cp "$SEED/_setup/docker-entrypoint.sh" /usr/local/bin/docker-entrypoint.sh \
 && chmod +x /usr/local/bin/docker-entrypoint.sh \
 && chmod +x "$SEED/_setup/install-all.sh" "$SEED/_setup/run.sh" "$SEED/_setup/serve-05.sh" || true

WORKDIR /workspace/exercises
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["bash"]
