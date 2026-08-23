from __future__ import annotations

import importlib
import json
import sys
from pathlib import Path

import pytest

from sample_database_app.store import PortalStore


def import_app_for_roots(data_root: Path, public_root: Path, monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setenv("SAMPLE_DB_DATA_ROOT", str(data_root))
    monkeypatch.setenv("SAMPLE_DB_PUBLIC_ROOT", str(public_root))
    monkeypatch.delenv("SAMPLE_DB_SECRET", raising=False)
    sys.modules.pop("sample_database_app.app", None)
    return importlib.import_module("sample_database_app.app")


def upsert_user(store: PortalStore, **kwargs):
    try:
        store.create_user(**kwargs)
    except ValueError as exc:
        if "用户名已存在" not in str(exc):
            raise
        store.update_user(
            kwargs["username"],
            role=kwargs["role"],
            display_name=kwargs.get("display_name") or "",
            group_name=kwargs.get("group_name") or "",
            new_password=kwargs["password"],
        )


@pytest.fixture()
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    data_root = tmp_path / "data"
    public_root = tmp_path / "public"
    monkeypatch.setenv("SAMPLE_DB_DATA_ROOT", str(data_root))
    monkeypatch.setenv("SAMPLE_DB_PUBLIC_ROOT", str(public_root))
    sys.modules.pop("sample_database_app.app", None)
    app_module = importlib.import_module("sample_database_app.app")
    app_module.app.config.update(TESTING=True)
    app_module.app.config["DATA_ROOT_FOR_TESTS"] = str(data_root)
    store = PortalStore.from_project_root(data_root)
    upsert_user(
        store,
        username="admin",
        password="admin-pass",
        role="admin",
        display_name="管理员",
        group_name="",
    )
    upsert_user(
        store,
        username="doctor",
        password="old-pass",
        role="user",
        display_name="陈总",
        group_name="柏熠",
    )
    upsert_user(
        store,
        username="group-lead",
        password="lead-pass",
        role="group_admin",
        display_name="组长",
        group_name="柏熠",
    )
    with app_module.app.test_client() as test_client:
        yield test_client


def login(client, username: str = "doctor", password: str = "old-pass"):
    response = client.post("/api/login", json={"username": username, "password": password})
    assert response.status_code == 200
    return response.get_json()


def test_missing_env_secret_is_persisted_across_app_restarts(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    data_root = tmp_path / "data"
    public_root = tmp_path / "public"
    first_module = import_app_for_roots(data_root, public_root, monkeypatch)
    secret_file = data_root / ".session_secret"

    first_secret = first_module.app.secret_key
    assert secret_file.read_text(encoding="utf-8").strip() == first_secret

    second_module = import_app_for_roots(data_root, public_root, monkeypatch)

    assert second_module.app.secret_key == first_secret


def test_login_cookie_is_persistent(client):
    response = client.post("/api/login", json={"username": "doctor", "password": "old-pass"})

    assert response.status_code == 200
    assert "Expires=" in response.headers["Set-Cookie"]


def test_regular_user_cannot_access_admin_user_list(client):
    login(client)

    response = client.get("/api/admin/users")

    assert response.status_code == 403


def test_regular_user_can_read_own_account(client):
    login(client)

    response = client.get("/api/me/account")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["username"] == "doctor"
    assert payload["display_name"] == "陈总"
    assert payload["role"] == "user"
    assert payload["group_name"] == "柏熠"


def test_regular_user_can_update_display_name_and_session(client):
    login(client)

    response = client.put("/api/me/account", json={"display_name": "陈医生"})

    assert response.status_code == 200
    assert response.get_json()["display_name"] == "陈医生"
    assert client.get("/api/me").get_json()["display_name"] == "陈医生"


def test_regular_user_password_change_requires_current_password(client):
    login(client)

    response = client.put(
        "/api/me/account",
        json={"display_name": "陈总", "current_password": "wrong-pass", "password": "new-pass"},
    )

    assert response.status_code == 400
    assert "当前密码不正确" in response.get_json()["error"]


def test_regular_user_can_change_password_with_current_password(client):
    login(client)

    response = client.put(
        "/api/me/account",
        json={"display_name": "陈总", "current_password": "old-pass", "password": "new-pass"},
    )

    assert response.status_code == 200
    client.post("/api/logout")
    assert client.post("/api/login", json={"username": "doctor", "password": "old-pass"}).status_code == 400
    assert client.post("/api/login", json={"username": "doctor", "password": "new-pass"}).status_code == 200


def test_regular_user_cannot_escalate_identity_fields(client):
    login(client)

    response = client.put(
        "/api/me/account",
        json={
            "display_name": "陈医生",
            "username": "root",
            "role": "admin",
            "group_name": "全局管理",
        },
    )

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["username"] == "doctor"
    assert payload["role"] == "user"
    assert payload["group_name"] == "柏熠"


def test_admin_user_management_still_works(client):
    login(client, username="admin", password="admin-pass")

    response = client.post(
        "/api/admin/users",
        json={"username": "nurse", "password": "nurse-pass", "role": "user", "group_name": "柏熠"},
    )

    assert response.status_code == 200
    assert response.get_json()["username"] == "nurse"


def write_tree_result(client, tree_id: str, *, created_by: str = "", owner_group: str = "") -> Path:
    root = Path(client.application.config["DATA_ROOT_FOR_TESTS"]) / "tree_runs" / tree_id
    root.mkdir(parents=True, exist_ok=True)
    result = {
        "tree_id": tree_id,
        "run_id": f"{tree_id}_run",
        "tree_data_mode": "whole_genome",
        "tree_method": "ml",
        "mode": "whole_genome",
        "method": "maximum_likelihood",
        "label": tree_id,
        "sample_count": 3,
        "newick": "(A:0.1,B:0.2,C:0.3);",
    }
    if created_by:
        result["created_by"] = created_by
    if owner_group:
        result["owner_group"] = owner_group
    (root / "tree_result.json").write_text(json.dumps(result), encoding="utf-8")
    return root


def test_group_admin_role_survives_login(client):
    payload = login(client, username="group-lead", password="lead-pass")

    assert payload["role"] == "group_admin"
    assert payload["group_name"] == "柏熠"


def test_tree_runs_are_limited_to_user_or_group(client):
    write_tree_result(client, "own-tree", created_by="doctor", owner_group="柏熠")
    write_tree_result(client, "group-tree", created_by="group-lead", owner_group="柏熠")
    write_tree_result(client, "other-tree", created_by="other", owner_group="别院")
    write_tree_result(client, "legacy-tree")
    login(client)

    response = client.get("/api/database/tree-runs")

    assert response.status_code == 200
    tree_ids = {item["tree_id"] for item in response.get_json()["items"]}
    assert {"own-tree", "group-tree"} <= tree_ids
    assert "other-tree" not in tree_ids
    assert "legacy-tree" not in tree_ids


def test_group_admin_can_delete_group_tree_but_not_other_group(client):
    write_tree_result(client, "group-tree", created_by="doctor", owner_group="柏熠")
    write_tree_result(client, "other-tree", created_by="other", owner_group="别院")
    login(client, username="group-lead", password="lead-pass")

    assert client.delete("/api/database/tree-runs/group-tree").status_code == 200
    assert client.delete("/api/database/tree-runs/other-tree").status_code == 403


def test_regular_user_cannot_delete_tree_results(client):
    write_tree_result(client, "own-tree", created_by="doctor", owner_group="柏熠")
    login(client)

    response = client.delete("/api/database/tree-runs/own-tree")

    assert response.status_code == 403


def test_legacy_tree_result_is_admin_only(client):
    write_tree_result(client, "legacy-tree")
    login(client)
    assert client.get("/api/database/tree-runs/legacy-tree/newick").status_code == 403

    client.post("/api/logout")
    login(client, username="admin", password="admin-pass")
    assert client.get("/api/database/tree-runs/legacy-tree/newick").status_code == 200
