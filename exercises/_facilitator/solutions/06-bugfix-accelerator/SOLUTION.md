# Modeloplossing — 06 bugfix-accelerator (Tom Lab A)

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Een kleine Flask **Todo-API** (`src/app.py`) heeft een gemelde bug:
`GET /todos?completed=false` geeft tóch voltooide taken terug. De rode test
`test_filter_open_todos_returns_only_open` reproduceert het symptoom; de rest
moet groen blijven. Leerdoel: een debugproces **aansturen** — eerst
reproduceren, AI meerdere hypotheses laten geven, bewust kiezen, en de fix met
regressietests verankeren.

- **AI-rol:** Orchestrator.
- **Niveau:** Hyperact 4-5 / David 3.

## Root cause

```python
completed = request.args.get("completed")   # -> de string "false"
if completed is not None:
    if completed:                            # niet-lege string is ALTIJD truthy
        items = [t for t in todos if t["completed"]]
    else:
        items = [t for t in todos if not t["completed"]]
```

Query-parameters zijn **strings**. `?completed=false` levert de string
`"false"`, en een niet-lege string is in Python **truthy**. De `if completed:`
neemt dus de "true"-tak — vandaar dat voltooide todo's terugkomen bij
`completed=false`. Alleen `?completed=` (lege string) zou de else-tak halen.
`?completed=true` werkt "toevallig" goed omdat die tak hetzelfde resultaat geeft.

## Modelaanpak

1. **Reproduceer**: `pytest` → bevestig dat alleen de open-filter-test rood is.
2. **Hypotheses** (laat AI er ≥2-3 geven met trade-offs), bv.:
   - string-truthiness (de echte oorzaak);
   - case-/whitespace-gevoeligheid;
   - ontbrekende validatie van ongeldige waarden.
3. **Kies & implementeer** een fix die de string echt naar bool parset:

```python
completed = request.args.get("completed")
if completed is not None:
    wants_completed = completed.strip().lower() in ("true", "1", "yes")
    items = [t for t in todos if t["completed"] is wants_completed]
return jsonify(items), 200
```

Alternatieven (allemaal valide, laat duo's de trade-off benoemen):
- expliciete mapping `{"true": True, "false": False}` met **400** bij een
  onbekende waarde (strenger, maar verandert gedrag voor rare input);
- een helper `parse_bool()` zodat dezelfde logica herbruikbaar is.

4. **Borg met regressietests**: minstens `?completed=false` (de bug), plus
   `?completed=true` en geen-parameter; eventueel rare casing/ongeldige waarde.

## Veelgemaakte fouten & valkuilen

- **Symptoom i.p.v. oorzaak** fixen: enkel `"false"` speciaal afvangen, terwijl
  elke niet-`"true"`-string dan nog steeds verkeerd valt.
- De eerste AI-hypothese blind doordrukken zonder te verifiëren dat het écht de
  truthiness is.
- Fixen **zonder** regressietest → de bug kan stilletjes terugkeren.
- De rode reproductietest verwijderen of bestaande tests aanpassen om groen te
  forceren (verboden).
- Een te strikte parser kiezen die bestaande groene tests breekt (bv. 400 gooien
  waar eerst een lijst kwam) zonder dat te benoemen.

## Debrief-vragen

- Hoeveel oorzaak-hypotheses gaf de AI, en hoe verifieerde je welke de juiste
  was? Kon je dat zelf, of leunde je op de AI?
- Loste je fix de **oorzaak** op (alle niet-true waarden) of enkel het symptoom
  van die ene test?
- Hielp reproduceren-vóór-fixen je sneller of trager dan meteen prikken?
- Welke randgevallen dekt je regressietest af (casing, ontbrekende param,
  ongeldige waarde)?
- **Meetblad:** tijd tot eerste werkende fix, tijd tot alle tests groen, aantal
  rework-iteraties na review.

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** AI genereert hypotheses en fixes, de mens stuurt
  het proces en bewaakt met tests — "humans on the loop".
- **David-rol / Tom-lab:** Orchestrator; dit is **Tom's Lab A** in **Blok 3**.
- **Blok 3-koppeling:** standaard duo-blok A. De meetpunten (tijd tot fix, tijd
  tot groen, iteraties na review) voeden **Blok 4** (vergelijking & kalibratie):
  hier vergelijk je hoe snel/robuust elk duo van issue naar geborgde fix ging.
