# 05-fullstack-feature-slice

> **Oefenfiche.** Bouw één kleine feature **end-to-end**, bewust buiten je
> vertrouwde laag. Backend-profielen bouwen de UI; frontend-profielen bouwen de
> API + validatie. Als architect overzie je de volledige stack.

## Onderdeel / Thema

Fullstack feature slice. Een mini-boodschappenlijst: een item toevoegen via een
formulier en het meteen in de lijst zien. De slice loopt door beide lagen — een
React/TypeScript-frontend en een Python/Flask-API — en is aan **beide kanten**
bewust onaf.

## AI-rol & niveau

- **AI-rol:** architect
- **Niveau:** 4-5 (Hyperact) / 3 (David Agentic Coding)
- **Wat dit traint:** de volledige stack overzien en beoordelen waar je
  AI-output goed kunt inschatten en waar je (in de onbekende laag) extra review
  nodig hebt.

## Geschatte tijd

±35 min. (richtlijn voor één duo)

## Context

Je krijgt twee zelfstandige subprojecten:

- `frontend/` — React + TypeScript (Vite). Toont de lijst en heeft een
  toevoeg-formulier.
- `api/` — Python/Flask. Bewaart de items in-memory en serveert ze.

> **Gekozen API-stack:** Python/Flask (boven PHP), omwille van eenvoud en snelle
> opstart. De keuze is bewust gedocumenteerd zodat ze later vervangbaar is.

De **GET-helft** werkt al: de API levert een startlijst en de frontend toont die.
De **toevoeg-helft** is aan beide kanten onaf:

- **Frontend:** `src/api.ts` (`addItem`) doet nog geen POST, en in `src/App.tsx`
  is de submit-handler nog niet aangesloten op API + lijst.
- **API:** in `src/app.py` is `POST /api/items` (validatie + opslag) nog niet
  geïmplementeerd.

De gewenste feature-spec voor `POST /api/items`:

- Body: JSON `{"name": <string>}`.
- Validatie: `name` verplicht, niet leeg na trimmen, max 100 tekens.
- Succes: item opslaan met nieuw id en teruggeven als JSON met status **201**.
- Ongeldig: JSON-foutmelding met status **400**.

> Codana-context kan hier later worden ingeplugd door "item/boodschappenlijst" te
> vervangen door een echt klein domeinobject uit een interne applicatie.

## Leerdoel

- Je kunt een dunne feature door de hele stack ontwerpen en de grenzen tussen
  frontend en backend bewust bepalen.
- Je kunt benoemen welke laag je goed kon beoordelen en welke extra review vroeg
  omdat ze buiten je comfortzone lag.

## Opdracht in stappen

1. Lees beide subprojecten: `frontend/src/` (+ `frontend/tests/`) en `api/src/`
   (+ `api/tests/`). Draai de tests om de rode (onaf) delen te zien.
2. **API-kant:** implementeer `POST /api/items` in `api/src/app.py` volgens de
   spec hierboven; maak `api/tests/test_items.py` groen.
3. **Frontend-kant:** implementeer `addItem` in `frontend/src/api.ts` en sluit de
   submit-handler in `frontend/src/App.tsx` aan zodat een nieuw item verschijnt;
   maak `frontend/tests/App.test.tsx` groen.
4. **End-to-end:** draai de API (`api/`) en `npm run dev` (`frontend/`) en
   doorloop het e2e-scenario hieronder. Klaar wanneer beide testsuites groen zijn
   én het e2e-scenario manueel slaagt.

### End-to-end scenario (happy path)

1. Start de API: in `api/` `flask --app src/app run` (poort 5000).
2. Start de frontend: in `frontend/` `npm run dev` (poort 5173, proxyt `/api`).
3. Open de app, typ een naam (bv. "melk") in het formulier en klik **Toevoegen**.
4. Verwacht: het nieuwe item verschijnt in de zichtbare lijst en blijft staan na
   een refresh-aanroep van de lijst (het is via de API opgeslagen).

> Een Playwright-stub die dit scenario beschrijft staat in
> `frontend/e2e/add-item.spec.ts`. Die slaagt pas als de volledige slice werkt.

## Wat AI WEL mag / NIET mag

> Dit is de kern van de oefening: de AI-inzet is bewust begrensd.

**WEL:**

- Code voorstellen voor de laag die je minder goed kent, mét uitleg.
- Het contract tussen frontend en API helpen vastleggen (vorm, statuscodes).
- Edge cases en validatieregels voorstellen.

**NIET:**

- De tests of de feature-spec aanpassen om sneller "groen" te halen.
- Het API-contract aan één kant stilzwijgend wijzigen zonder de andere kant mee
  te nemen.

## Randvoorwaarden & guards

Per subproject (zie `TEMPLATE/CONVENTIONS.md`):

- **Dependency-bestand:** `frontend/package.json` · `api/requirements.txt`
  (+ `requirements-dev.txt`)
- **Lint/format:** eslint + prettier (frontend) · ruff (api)
- **Test-runner:** vitest (frontend) · pytest (api) · Playwright voor e2e (stub)
- **Hooks/CI (optioneel):** n.v.t.
- **Niet aanraken:** `frontend/tests/App.test.tsx` en `api/tests/test_items.py`
  leggen het gewenste eindgedrag vast; het e2e-scenario hierboven is het contract.

## Reflectievragen

- Welke laag (frontend of API) kon je het best zelf beoordelen, en welke vroeg
  meer review? Waarom?
- Waar zat de grootste onzekerheid: in de code, in het contract tussen de lagen,
  of in de end-to-end-integratie?
- Wat hielp om de "andere" laag toch met vertrouwen op te leveren?

## Meetpunten

Noteer kort voor jezelf (of bespreek in je duo):

- **Tijd tot eerste werkende oplossing:** wanneer slaagt het e2e-scenario voor
  het eerst end-to-end?
- **Kwaliteit:** beide testsuites groen zonder de tests te wijzigen; klopt de
  validatie (lege/te lange naam → 400).
- **Aantal rework-iteraties:** review-/fixrondes per laag tot groen + akkoord.

## Verder experimenteren

- Voeg een tweede e2e-pad toe: een ongeldige invoer die netjes een foutmelding
  toont in de UI.
- Vervang de Flask-API door een PHP-variant met hetzelfde contract.
- Maak de in-memory opslag persistent (bestand of DB) en bekijk wat dat met de
  tests doet.
