# Modeloplossing — 05 fullstack-feature-slice

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Eén kleine feature — "voeg item toe aan boodschappenlijst" — end-to-end, over
twee lagen: een **Flask-API** (`api/`) en een **React/TS-frontend**
(`frontend/`). De **GET-helft is al bedraad**; de **POST-helft + frontend-wiring
zijn de bewuste lacunes**. Leerdoel: buiten je eigen laag werken en de
**architect-rol** (volledige stack overzien) ervaren.

- **AI-rol:** Architect.
- **Niveau:** Hyperact 4-5 / David 3.

## Modelaanpak — de twee lacunes

### 1. Backend: `POST /api/items` (`api/src/app.py`)

Spec staat bovenaan het bestand: body `{"name": <string>}`, naam verplicht,
niet-leeg na trimmen, max 100 tekens. Succes → item met nieuw incrementeel `id`,
status **201**. Ongeldig → JSON-fout, status **400**.

```python
@app.post("/api/items")
def create_item():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    if not name or len(name) > 100:
        return jsonify({"error": "invalid name"}), 400
    item = {"id": next_id["value"], "name": name}
    next_id["value"] += 1
    items.append(item)
    return jsonify(item), 201
```

### 2. Frontend: `addItem` + submit-wiring

`frontend/src/api.ts` — `addItem` doet de POST en geeft het aangemaakte item terug:

```ts
export async function addItem(name: string): Promise<Item> {
  const response = await fetch(`${BASE_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error(`Failed to add item (status ${response.status})`);
  return (await response.json()) as Item;
}
```

`frontend/src/App.tsx` — `handleAdd` roept `addItem` aan en werkt de lijst (en
foutmelding) bij zodat het nieuwe item meteen verschijnt:

```ts
async function handleAdd(name: string) {
  try {
    const created = await addItem(name);
    setItems((prev) => [...prev, created]);
    setError(null);
  } catch (err) {
    setError(String(err));
  }
}
```

(`addItem` importeren uit `./api`.) De unit-test mockt `api.addItem` en
verwacht `toHaveBeenCalledWith("melk")` + dat "melk" in de lijst verschijnt; de
Playwright-e2e (`e2e/add-item.spec.ts`) test de echte flow.

## Aandachtspunten

- **Validatie aan beide kanten**: de tests dwingen server-side validatie af
  (lege/te lange naam → 400). De frontend hoeft niet per se client-side te
  valideren, maar moet de fout wel **afhandelen** (catch → `setError`).
- **`request.get_json(silent=True)`**: zonder `silent=True` gooit Flask bij
  ontbrekende/ongeldige body een 415/400 op een andere manier; trimmen vóór de
  lengtecheck.
- **State-update immutably** in React (`[...prev, created]`), niet `items.push`.
- **In-memory store reset** bij herstart — prima voor de oefening, maar benoem
  dat dit geen persistentie is.

## Veelgemaakte fouten & valkuilen

- Alleen de eigen laag bouwen en de "andere" laag (API of UI) niet reviewen —
  precies de gewoonte die deze oefening wil doorbreken.
- Frontend `addItem` wel implementeren maar `handleAdd` vergeten aansluiten →
  knop doet niets, lijst ververst niet.
- Server geeft 200 i.p.v. 201, of stuurt de hele lijst terug i.p.v. het ene
  aangemaakte item (test verwacht `body["name"]` + `id`).
- Validatie vergeten of alleen client-side doen → de 400-tests blijven rood.
- React-state muteren i.p.v. nieuwe array zetten → UI ververst niet.
- `Content-Type: application/json` header vergeten → `request.get_json` faalt.

## Debrief-vragen

- Welke laag kon je goed beoordelen en waar had je extra context/AI-hulp nodig?
- Hoe zeker was je over de "andere" laag? Heb je de AI-output daar even kritisch
  gereviewd als in je eigen laag?
- Waar zat de echte koppeling: contract (JSON-vorm, statuscodes) tussen frontend
  en backend? Hoe hielp het om dat contract eerst expliciet te maken?
- Wat zou breken als de API het item-formaat zou wijzigen — en hoe snel zou je
  dat merken?

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** AI overbrugt de drempel naar een onbekende laag;
  de mens bewaakt het contract en reviewt beide kanten.
- **David-rol:** Architect ("fullstack feature slice — buiten je eigen laag,
  van hokjes naar fullstack", David §1.1).
- Sluit aan op het besliskader: in je eigen laag kun je snel/goed controleren
  (hoog niveau kan), in de vreemde laag verschuift dat — bewust reviewen.
