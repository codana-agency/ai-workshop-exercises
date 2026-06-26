import { expect, test } from "@playwright/test";

/**
 * End-to-end scenario (happy path) for the feature slice:
 *   1. Open the app.
 *   2. Type a new item name in the form.
 *   3. Submit the form.
 *   4. The new item appears in the visible list (persisted via the API).
 *
 * This stub documents the scenario. It only passes once BOTH sides of the slice
 * are implemented (frontend wiring + API POST endpoint) and both servers run.
 */
test("a new item added via the form appears in the list", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("Nieuw item").fill("melk");
  await page.getByRole("button", { name: "Toevoegen" }).click();

  // EXERCISE: dit scenario slaagt pas als de volledige slice werkt (frontend +
  // API). Implementeer beide kanten en zorg dat het nieuwe item zichtbaar wordt.
  // (geen oplossing)
  await expect(page.getByRole("listitem", { name: "melk" })).toBeVisible();
});
