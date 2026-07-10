import os
import sys

from fastapi.testclient import TestClient


sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ["DATABASE_URL"] = "sqlite:///./test_backend.db"

from app.main import app  # noqa: E402
from app.db.session import Base, engine  # noqa: E402


Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)
client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_auth_register_login_and_me():
    register_payload = {
        "email": "admin@example.com",
        "password": "password123",
        "firstName": "Admin",
        "lastName": "User",
    }
    register_response = client.post("/api/v1/auth/register", json=register_payload)
    assert register_response.status_code == 200
    register_data = register_response.json()
    assert register_data["success"] is True
    otp = register_data["data"]["otp"]

    verify_response = client.post("/api/v1/auth/verify-otp", json={"email": "admin@example.com", "otp": otp})
    assert verify_response.status_code == 200
    assert verify_response.json()["success"] is True

    login_response = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "password123"},
    )
    assert login_response.status_code == 200
    login_data = login_response.json()
    token = login_data["data"]["accessToken"]
    assert token

    me_response = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_response.status_code == 200
    assert me_response.json()["data"]["email"] == "admin@example.com"


def test_contacts_crud():
    login_response = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.com", "password": "password123"},
    )
    token = login_response.json()["data"]["accessToken"]
    headers = {"Authorization": f"Bearer {token}"}

    create_response = client.post(
        "/api/v1/contacts",
        json={"email": "alice@example.com", "firstName": "Alice", "status": "SUBSCRIBED", "tags": ["vip"]},
        headers=headers,
    )
    assert create_response.status_code == 200
    contact_id = create_response.json()["data"]["id"]

    list_response = client.get("/api/v1/contacts?page=1&limit=10", headers=headers)
    assert list_response.status_code == 200
    assert list_response.json()["success"] is True

    delete_response = client.delete(f"/api/v1/contacts/{contact_id}", headers=headers)
    assert delete_response.status_code == 200
    assert delete_response.json()["success"] is True


if __name__ == "__main__":
    print("Running backend tests...")
    test_health()
    test_auth_register_login_and_me()
    test_contacts_crud()
    print("All backend tests passed.")
