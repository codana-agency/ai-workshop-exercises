import type { Item } from "./types";

const BASE_URL = "/api";

/**
 * Fetch the current list of items from the API.
 * This half of the feature slice is already wired up.
 */
export async function getItems(): Promise<Item[]> {
  const response = await fetch(`${BASE_URL}/items`);
  if (!response.ok) {
    throw new Error(`Failed to load items (status ${response.status})`);
  }
  return (await response.json()) as Item[];
}

/**
 * Create a new item via the API and return the created item.
 *
 * Expected behavior once implemented:
 *  - POST the new name to `${BASE_URL}/items` as JSON `{ name }`.
 *  - Return the created `Item` (with the id assigned by the API) on success.
 *  - Throw an Error when the API rejects the request (e.g. validation error).
 */
export async function addItem(name: string): Promise<Item> {
  // EXERCISE: de POST-aanroep naar de API ontbreekt nog; deze functie moet het
  // nieuwe item aanmaken en teruggeven volgens de beschrijving hierboven.
  // (geen oplossing)
  throw new Error("not implemented");
}
