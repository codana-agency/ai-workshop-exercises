import pytest

from app import create_app


@pytest.fixture
def client():
    app = create_app()
    app.testing = True
    return app.test_client()


def test_list_items_returns_seed_data(client):
    response = client.get("/api/items")
    assert response.status_code == 200
    body = response.get_json()
    assert any(item["name"] == "brood" for item in body)


def test_create_item_returns_created_item(client):
    response = client.post("/api/items", json={"name": "melk"})
    assert response.status_code == 201
    body = response.get_json()
    assert body["name"] == "melk"
    assert "id" in body


def test_created_item_appears_in_the_list(client):
    client.post("/api/items", json={"name": "kaas"})
    response = client.get("/api/items")
    names = [item["name"] for item in response.get_json()]
    assert "kaas" in names


def test_create_item_rejects_empty_name(client):
    response = client.post("/api/items", json={"name": "   "})
    assert response.status_code == 400


def test_create_item_rejects_too_long_name(client):
    response = client.post("/api/items", json={"name": "x" * 101})
    assert response.status_code == 400
