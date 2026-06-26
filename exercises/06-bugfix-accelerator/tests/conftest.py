import pytest

from app import create_app


@pytest.fixture
def client():
    app = create_app()
    app.config.update(TESTING=True)
    return app.test_client()


@pytest.fixture
def seeded_client(client):
    """A client with two todos: one open, one completed."""
    client.post("/todos", json={"title": "buy milk"})
    client.post("/todos", json={"title": "walk dog", "completed": True})
    return client
