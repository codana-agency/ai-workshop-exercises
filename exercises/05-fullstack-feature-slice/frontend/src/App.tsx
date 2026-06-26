import { useEffect, useState } from "react";
import { getItems } from "./api";
import { ItemForm } from "./components/ItemForm";
import type { Item } from "./types";

export function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getItems()
      .then(setItems)
      .catch((err: unknown) => setError(String(err)));
  }, []);

  async function handleAdd(name: string) {
    // EXERCISE: het toevoegen is nog niet aangesloten op de API en de lijst.
    // Roep de juiste API-functie aan en werk de zichtbare lijst (en eventuele
    // foutmelding) bij, zodat een nieuw item meteen verschijnt. (geen oplossing)
  }

  return (
    <main>
      <h1>Boodschappenlijst</h1>
      <ItemForm onSubmit={handleAdd} />
      {error && <p role="alert">{error}</p>}
      <ul aria-label="Boodschappen">
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </main>
  );
}
