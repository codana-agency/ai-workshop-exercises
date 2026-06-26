"""A tiny in-memory Todo API built with Flask.

Endpoints:
    POST   /todos            create a todo  (JSON: {"title": str, "completed": bool?})
    GET    /todos            list todos, optional filter ?completed=true|false
    GET    /todos/<id>       fetch a single todo
    PATCH  /todos/<id>       update title and/or completed
    DELETE /todos/<id>       delete a todo

Run the development server with:

    python src/app.py
"""

from __future__ import annotations

from flask import Flask, jsonify, request


def create_app() -> Flask:
    app = Flask(__name__)

    todos: list[dict] = []
    next_id = {"value": 1}

    @app.post("/todos")
    def create_todo():
        data = request.get_json(silent=True) or {}
        title = data.get("title")
        if not title:
            return jsonify({"error": "title is required"}), 400
        todo = {
            "id": next_id["value"],
            "title": title,
            "completed": bool(data.get("completed", False)),
        }
        next_id["value"] += 1
        todos.append(todo)
        return jsonify(todo), 201

    @app.get("/todos")
    def list_todos():
        completed = request.args.get("completed")
        items = todos
        if completed is not None:
            # EXERCISE: het filteren op de query-parameter 'completed' gedraagt
            # zich niet voor elke waarde zoals een gebruiker zou verwachten
            if completed:
                items = [t for t in todos if t["completed"]]
            else:
                items = [t for t in todos if not t["completed"]]
        return jsonify(items), 200

    @app.get("/todos/<int:todo_id>")
    def get_todo(todo_id: int):
        for todo in todos:
            if todo["id"] == todo_id:
                return jsonify(todo), 200
        return jsonify({"error": "not found"}), 404

    @app.patch("/todos/<int:todo_id>")
    def update_todo(todo_id: int):
        data = request.get_json(silent=True) or {}
        for todo in todos:
            if todo["id"] == todo_id:
                if "title" in data:
                    todo["title"] = data["title"]
                if "completed" in data:
                    todo["completed"] = bool(data["completed"])
                return jsonify(todo), 200
        return jsonify({"error": "not found"}), 404

    @app.delete("/todos/<int:todo_id>")
    def delete_todo(todo_id: int):
        for index, todo in enumerate(todos):
            if todo["id"] == todo_id:
                todos.pop(index)
                return "", 204
        return jsonify({"error": "not found"}), 404

    return app


if __name__ == "__main__":
    create_app().run(debug=True)
