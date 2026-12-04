"""End-to-end test: Login then GET /api/v1/users."""
import httpx

BASE = "http://127.0.0.1:8000"

# 1. Login
print("=== Login ===")
r = httpx.post(f"{BASE}/api/v1/auth/login", json={
    "email": "hr@evolaxistect.com",
    "password": "password123",
}, timeout=15)
print(f"Status: {r.status_code}")
body = r.json()
if r.status_code != 200:
    print(f"Login failed: {body}")
    exit(1)

token = body["data"]["access_token"]
print(f"Token: {token[:40]}...")

# 2. Health
print("\n=== Health ===")
r = httpx.get(f"{BASE}/api/v1/health", timeout=10)
print(f"Status: {r.status_code}")

# 3. GET /api/v1/users
print("\n=== GET /api/v1/users ===")
r = httpx.get(f"{BASE}/api/v1/users", headers={"Authorization": f"Bearer {token}"}, timeout=15)
print(f"Status: {r.status_code}")
print(f"Body: {r.text}")
