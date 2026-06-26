# Conventies voor oefenmappen

Dit document is het **contract** voor elke oefenmap (`01-09`). Houd je hier
strikt aan zodat alle oefeningen consistent zijn en elke map later los naar een
eigen repo kan worden afgesplitst.

## 1. Vaste mapstructuur

Elke oefenmap volgt dezelfde basislayout. Taal-specifieke configbestanden komen
op de root van de oefenmap (zodat de map een zelfstandig project is).

```text
<NN-naam>/
  README.md            # de oefenfiche (kopie van TEMPLATE/README.md, ingevuld)
  src/                 # starter-code met de bewuste lacune/bug/zwakte
  tests/               # tests die (deels) het gewenste eindgedrag vastleggen
  <dependency-bestand> # package.json | pyproject.toml of requirements.txt | composer.json
  <lint/format-config> # zie per-taal hieronder
  <test-runner-config> # zie per-taal hieronder
  .gitignore           # taal-passend (node_modules/, .venv/, vendor/, ...)
  [.hooks of CI]       # optioneel; verplicht voor 09-sturen-via-guards
```

Regels:

- **`src/` en `tests/` bestaan altijd**, ook als ze (nog) leeg zijn — gebruik
  dan een `.gitkeep`.
- Eén oefenmap = één taal-project. De enige uitzondering is **02
  (bekende-vs-onbekende-taal)**: die heeft drie subprojecten, elk met de eigen
  layout hierboven:

  ```text
  02-bekende-vs-onbekende-taal/
    typescript/  ( src/ tests/ package.json ... )
    python/      ( src/ tests/ pyproject.toml ... )
    php/         ( src/ tests/ composer.json ... )
  ```

- Idem voor **05 (fullstack-feature-slice)**: een `frontend/` (React/TS) en een
  `api/` (PHP of Python) submap, elk met eigen guards.

## 2. Naamgeving

- **Oefenmappen:** `NN-kebab-case` met twee cijfers, bv. `03-primm`,
  `07-test-lift-false-confidence`.
- **Bestanden/identifiers in code:** Engels, idiomatisch per taal
  (`camelCase`/`PascalCase` voor TS, `snake_case` voor Python, PSR voor PHP).
- **Tests:** `*.test.ts` / `*.spec.ts` (TS), `test_*.py` (Python),
  `*Test.php` (PHP).
- **Deelnemersmateriaal (README, comments die de oefening uitleggen):**
  Nederlands. Code-comments mogen Engels zijn.

## 3. Per-taal guards (verplicht minimum)

Guards zijn het vangnet dat handmatige controle vervangt naarmate AI meer doet.
Elke oefenmap voorziet, passend bij de taal, minstens: een dependency-bestand,
lint/format, en een test-runner.

### TypeScript / Node

- **Dependency-bestand:** `package.json` (met `scripts`: `lint`, `format`, `test`).
- **Lint/format:** **ESLint** (+ `@typescript-eslint`) en **Prettier**.
- **Test-runner:** **Vitest** (voorkeur) of **Jest**.
- **Optioneel:** **Husky** pre-commit hook die `lint` + `test` draait.
  Verplicht voor `09-sturen-via-guards`.
- **Suggestie scripts:**

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --check .",
    "test": "vitest run"
  }
}
```

### Python

- **Dependency-bestand:** `pyproject.toml` (voorkeur) of `requirements.txt`
  (+ `requirements-dev.txt`).
- **Lint/format:** **Ruff** (`ruff check` + `ruff format`).
- **Test-runner:** **pytest**.
- **Optioneel:** pre-commit via het `pre-commit`-framework
  (`.pre-commit-config.yaml`).
- **Suggestie commando's:** `ruff check .` · `ruff format --check .` · `pytest`.

### PHP

- **Dependency-bestand:** `composer.json` (met `scripts`: `lint`, `test`).
- **Lint/format:** **PHP_CodeSniffer** (`phpcs`, standaard **PSR-12**); optioneel
  `phpcbf` om te fixen.
- **Test-runner:** **PHPUnit**.
- **Optioneel:** pre-commit hook via Composer-script of een git-hook.
- **Suggestie scripts:**

```json
{
  "scripts": {
    "lint": "phpcs --standard=PSR-12 src tests",
    "test": "phpunit"
  }
}
```

## 4. De bewuste lacune/bug/zwakte documenteren

Elke oefening heeft een **bewust ingebouwd** probleem (een lacune, bug, zwakke
test, code-smell of ongewenst gedrag). Documenteer dit consistent:

- **In de oefenfiche (`README.md`)** beschrijf je het probleem alleen
  *functioneel/vanuit de deelnemer* (in de secties **Context** en **Opdracht in
  stappen**). Geef **niet** de oplossing weg.
- **In de code** markeer je het aangrijppunt met een gestandaardiseerde comment,
  zodat het vindbaar is maar de oplossing niet verklapt wordt:

  ```text
  // EXERCISE: <korte beschrijving van wat hier mis/onaf is>  (geen oplossing)
  ```

  (Gebruik de comment-syntax van de taal: `//`, `#`, `/* */`.)
- **De volledige uitleg + modelaanpak + valkuilen** horen **niet** in de
  oefenmap (zie volgende sectie).

## 5. Modeloplossing staat NIET in de oefenmap

> **Belangrijk:** plaats nooit een `SOLUTION.md` of uitgewerkte oplossing in de
> oefenmap zelf — deelnemers mogen die niet zien.

Documenteer de modelaanpak, veelgemaakte fouten en debrief-aanknopingspunten
**buiten** deze repository of in apart materiaal dat deelnemers niet krijgen.

## 6. Checklist voor een nieuwe oefening

- [ ] Map `NN-naam` aangemaakt door `TEMPLATE/` te kopiëren.
- [ ] `README.md` (oefenfiche) volledig ingevuld, alle kopjes behouden.
- [ ] `src/` en `tests/` aanwezig (met `.gitkeep` indien leeg).
- [ ] Dependency-bestand + lint/format + test-runner aanwezig voor de taal.
- [ ] Bewuste lacune/bug gemarkeerd met `EXERCISE:`-comment, zonder oplossing.
- [ ] `.gitignore` toegevoegd, passend bij de taal.
- [ ] Geen `SOLUTION.md` of uitgewerkte oplossing in de oefenmap.
- [ ] Map werkt zelfstandig (te clonen/af te splitsen zonder de rest van de monorepo).
