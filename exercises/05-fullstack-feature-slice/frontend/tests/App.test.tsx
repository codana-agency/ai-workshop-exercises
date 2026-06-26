import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../src/App";
import * as api from "../src/api";

describe("App — boodschappenlijst", () => {
  beforeEach(() => {
    vi.spyOn(api, "getItems").mockResolvedValue([{ id: 1, name: "brood" }]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders items loaded from the API", async () => {
    render(<App />);
    expect(await screen.findByText("brood")).toBeInTheDocument();
  });

  it("adds a new item through the form and shows it in the list", async () => {
    const addItem = vi
      .spyOn(api, "addItem")
      .mockResolvedValue({ id: 2, name: "melk" });

    render(<App />);
    await screen.findByText("brood");

    await userEvent.type(screen.getByLabelText("Nieuw item"), "melk");
    await userEvent.click(screen.getByRole("button", { name: "Toevoegen" }));

    expect(addItem).toHaveBeenCalledWith("melk");
    await waitFor(() => {
      expect(screen.getByText("melk")).toBeInTheDocument();
    });
  });
});
