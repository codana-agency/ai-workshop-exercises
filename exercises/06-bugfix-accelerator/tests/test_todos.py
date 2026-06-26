"""Tests for the Todo API.

`test_filter_open_todos_returns_only_open` REPRODUCES the reported bug and is
expected to be RED on the starter code. The other tests describe behavior that
must keep working (stay GREEN) while you fix the bug.
"""


def test_create_todo_returns_201_and_body(client):
    resp = client.post("/todos", json={"title": "buy milk"})
    assert resp.status_code == 201
    body = resp.get_json()
    assert body["title"] == "buy milk"
    assert body["completed"] is False
    assert body["id"] == 1


def test_create_without_title_returns_400(client):
    resp = client.post("/todos", json={})
    assert resp.status_code == 400


def test_list_all_todos(seeded_client):
    resp = seeded_client.get("/todos")
    assert resp.status_code == 200
    assert len(resp.get_json()) == 2


def test_get_single_todo(seeded_client):
    resp = seeded_client.get("/todos/1")
    assert resp.status_code == 200
    assert resp.get_json()["title"] == "buy milk"


def test_get_missing_todo_returns_404(client):
    resp = client.get("/todos/999")
    assert resp.status_code == 404


def test_patch_marks_todo_completed(seeded_client):
    resp = seeded_client.patch("/todos/1", json={"completed": True})
    assert resp.status_code == 200
    assert resp.get_json()["completed"] is True


def test_delete_todo(seeded_client):
    assert seeded_client.delete("/todos/1").status_code == 204
    assert seeded_client.get("/todos/1").status_code == 404


def test_filter_completed_todos_returns_only_completed(seeded_client):
    resp = seeded_client.get("/todos?completed=true")
    assert resp.status_code == 200
    titles = [t["title"] for t in resp.get_json()]
    assert titles == ["walk dog"]


def test_filter_open_todos_returns_only_open(seeded_client):
    # Reproduces the reported bug: filtering on not-yet-completed todos.
    resp = seeded_client.get("/todos?completed=false")
    assert resp.status_code == 200
    titles = [t["title"] for t in resp.get_json()]
    assert titles == ["buy milk"]
