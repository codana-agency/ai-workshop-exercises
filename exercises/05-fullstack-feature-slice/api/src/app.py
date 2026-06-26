"""Minimal Flask API for exercise 05 (fullstack feature slice).

The GET half of the feature slice is wired up. The POST half — creating and
validating a new item — is intentionally left incomplete for the exercise.

Feature spec for POST /api/items (to implement):
  - Request body: JSON {"name": <string>}.
  - Validation: name is required, non-empty after trimming, max 100 characters.
  - On success: store the item with a new incremental id and return it as JSON
    with HTTP status 201.
  - On invalid input: return a JSON error with HTTP status 400.
"""

from flask import Flask, jsonify, request


def create_app() -> Flask:
    app = Flask(__name__)

    # In-memory store. Resets on every app start; fine for the exercise.
    items: list[dict] = [{"id": 1, "name": "brood"}]
    next_id = {"value": 2}

    @app.get("/api/items")
    def list_items():
        return jsonify(items)

    @app.post("/api/items")
    def create_item():
        # EXERCISE: het aanmaken + valideren van een item ontbreekt nog.
        # Implementeer de validatie en opslag volgens de spec bovenaan dit
        # bestand en geef het nieuwe item terug met de juiste statuscode.
        # (geen oplossing)
        _ = (request, items, next_id)
        return jsonify({"error": "not implemented"}), 501

    return app


if __name__ == "__main__":
    create_app().run(port=5000, debug=True)
