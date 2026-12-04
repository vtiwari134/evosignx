"""Generate a complete Postman collection for the Evolex eSign API.

The output is intended to be imported directly into Postman. It keeps the
endpoint list in sync with FastAPI's OpenAPI schema, then overlays realistic
example request bodies and Postman tests that persist common IDs/tokens.
"""

from __future__ import annotations

import json
import os
import sys
from collections import OrderedDict
from copy import deepcopy
from typing import Any

sys.path.insert(0, os.path.abspath("."))

from app.main import app  # noqa: E402


OUTPUT_FILE = "evolex_esign_complete_postman_collection.json"
POSTMAN_SCHEMA = "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"

UUID_EXAMPLE = "123e4567-e89b-12d3-a456-426614174000"
SIGNATURE_PNG_BASE64 = (
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8"
    "/x8AAwMCAO+/p9sAAAAASUVORK5CYII="
)

VARIABLES = OrderedDict(
    [
        ("base_url", "http://localhost:8000"),
        ("access_token", ""),
        ("refresh_token", ""),
        ("org_id", UUID_EXAMPLE),
        ("user_id", UUID_EXAMPLE),
        ("role_id", UUID_EXAMPLE),
        ("permission_id", "1"),
        ("signatory_id", UUID_EXAMPLE),
        ("document_id", UUID_EXAMPLE),
        ("workflow_id", UUID_EXAMPLE),
        ("step_id", UUID_EXAMPLE),
        ("signature_field_id", UUID_EXAMPLE),
        ("notification_id", UUID_EXAMPLE),
        ("signing_token", "paste-signing-token-here"),
        ("signer_email", "signer@example.com"),
        ("otp_code", "123456"),
    ]
)

PATH_VARIABLE_VALUES = {
    "org_id": "{{org_id}}",
    "user_id": "{{user_id}}",
    "role_id": "{{role_id}}",
    "signatory_id": "{{signatory_id}}",
    "doc_id": "{{document_id}}",
    "document_id": "{{document_id}}",
    "workflow_id": "{{workflow_id}}",
    "step_id": "{{step_id}}",
    "signature_field_id": "{{signature_field_id}}",
    "notification_id": "{{notification_id}}",
    "token": "{{signing_token}}",
}

QUERY_VALUES = {
    "page": "1",
    "page_size": "20",
    "status": "ACTIVE",
    "module": "documents",
    "email": "{{signer_email}}",
    "otp_code": "{{otp_code}}",
    "reason": "Cancelled during API testing",
    "resource_type": "workflow",
}

CUSTOM_BODIES: dict[tuple[str, str], dict[str, Any]] = {
    ("POST", "/api/v1/auth/login"): {
        "email": "admin@evolex.io",
        "password": "Str0ng!Pass",
    },
    ("POST", "/api/v1/auth/refresh"): {
        "refresh_token": "{{refresh_token}}",
    },
    ("POST", "/api/v1/auth/password-reset/request"): {
        "email": "admin@evolex.io",
    },
    ("POST", "/api/v1/auth/password-reset/confirm"): {
        "token": "paste-password-reset-token-here",
        "new_password": "N3wStr0ng!Pass",
    },
    ("POST", "/api/v1/auth/change-password"): {
        "current_password": "Str0ng!Pass",
        "new_password": "N3wStr0ng!Pass",
    },
    ("POST", "/api/v1/organizations"): {
        "name": "Acme Corporation",
        "code": "ACME",
        "contact_email": "admin@acme.com",
        "contact_phone": "+15551234567",
        "address": "100 Market Street, San Francisco, CA",
        "subscription_plan": "enterprise",
        "max_users": 50,
        "max_documents_per_month": 1000,
    },
    ("PUT", "/api/v1/organizations/{org_id}"): {
        "name": "Acme Corporation",
        "contact_email": "admin@acme.com",
        "contact_phone": "+15557654321",
        "address": "101 Market Street, San Francisco, CA",
        "logo_url": "https://example.com/logo.png",
        "timezone": "UTC",
        "status": "active",
        "subscription_plan": "enterprise",
        "max_users": 100,
        "max_documents_per_month": 2000,
        "data_retention_days": 365,
    },
    ("POST", "/api/v1/users"): {
        "email": "jane.doe@example.com",
        "password": "Str0ng!Pass",
        "full_name": "Jane Doe",
        "employee_code": "EMP-1001",
        "phone": "+15550101010",
        "role_ids": ["{{role_id}}"],
    },
    ("PUT", "/api/v1/users/{user_id}"): {
        "full_name": "Jane A. Doe",
        "phone": "+15550109999",
        "employee_code": "EMP-1001",
        "profile_image_url": "https://example.com/jane.png",
        "status": "active",
    },
    ("PUT", "/api/v1/users/{user_id}/roles"): {
        "role_ids": ["{{role_id}}"],
    },
    ("POST", "/api/v1/roles"): {
        "name": "Document Manager",
        "description": "Can manage documents, signatories, and workflows.",
    },
    ("PUT", "/api/v1/roles/{role_id}"): {
        "name": "Senior Document Manager",
        "description": "Can manage document workflows end to end.",
    },
    ("PUT", "/api/v1/roles/{role_id}/permissions"): {
        "permission_ids": [1, 2, 3],
    },
    ("POST", "/api/v1/signatories"): {
        "email": "{{signer_email}}",
        "name": "Alex Johnson",
        "phone": "+15550202020",
        "company": "Partner LLC",
        "signatory_type": "EXTERNAL",
    },
    ("PUT", "/api/v1/signatories/{signatory_id}"): {
        "name": "Alex Johnson",
        "phone": "+15550202999",
        "company": "Partner LLC",
        "is_active": True,
    },
    ("POST", "/api/v1/signatories/bulk-import"): {
        "signatories": [
            {
                "email": "signer.one@example.com",
                "name": "Signer One",
                "phone": "+15550303030",
                "company": "Partner LLC",
                "signatory_type": "EXTERNAL",
            },
            {
                "email": "signer.two@example.com",
                "name": "Signer Two",
                "phone": "+15550404040",
                "company": "Partner LLC",
                "signatory_type": "EXTERNAL",
            },
        ],
    },
    ("PUT", "/api/v1/documents/{doc_id}"): {
        "title": "Updated Mutual NDA",
        "description": "Updated document description.",
    },
    ("POST", "/api/v1/workflows"): {
        "document_id": "{{document_id}}",
        "title": "Mutual NDA Signing Workflow",
        "description": "Collect the required NDA signature.",
        "workflow_type": "SEQUENTIAL",
        "steps": [
            {
                "signatory_id": "{{signatory_id}}",
                "step_order": 1,
                "step_group": 0,
                "action_type": "SIGN",
                "is_optional": False,
                "due_date": "2026-07-08T10:00:00Z",
                "signature_fields": [
                    {
                        "field_type": "SIGNATURE",
                        "page_number": 1,
                        "x_position": 120,
                        "y_position": 620,
                        "width": 180,
                        "height": 60,
                        "is_required": True,
                        "label": "Signer Signature",
                        "placeholder": "Sign here",
                    },
                    {
                        "field_type": "DATE",
                        "page_number": 1,
                        "x_position": 340,
                        "y_position": 620,
                        "width": 120,
                        "height": 30,
                        "is_required": True,
                        "label": "Signing Date",
                        "placeholder": "Date",
                    },
                ],
            }
        ],
        "expires_at": "2026-07-15T10:00:00Z",
        "reminder_interval_hours": 24,
        "max_reminders": 3,
    },
    ("PUT", "/api/v1/workflows/{workflow_id}"): {
        "title": "Updated NDA Signing Workflow",
        "description": "Updated workflow description.",
        "expires_at": "2026-07-20T10:00:00Z",
    },
    ("POST", "/api/v1/signatures/capture"): {
        "signature_field_id": "{{signature_field_id}}",
        "signature_type": "DRAWN",
        "signature_data": SIGNATURE_PNG_BASE64,
        "font_name": None,
    },
    ("POST", "/api/v1/signing/{token}/sign"): {
        "signature_field_id": "{{signature_field_id}}",
        "signature_type": "DRAWN",
        "signature_data": SIGNATURE_PNG_BASE64,
        "font_name": None,
    },
}


def resolve_ref(schema: dict[str, Any], spec: dict[str, Any]) -> dict[str, Any]:
    ref = schema.get("$ref")
    if not ref:
        return schema
    current: Any = spec
    for part in ref.lstrip("#/").split("/"):
        current = current[part]
    return current


def sample_from_schema(schema: dict[str, Any], spec: dict[str, Any]) -> Any:
    schema = resolve_ref(schema, spec)

    if "anyOf" in schema:
        non_null = [s for s in schema["anyOf"] if s.get("type") != "null"]
        return sample_from_schema(non_null[0] if non_null else schema["anyOf"][0], spec)

    if "allOf" in schema:
        merged: dict[str, Any] = {"type": "object", "properties": {}}
        for sub_schema in schema["allOf"]:
            resolved = resolve_ref(sub_schema, spec)
            merged["properties"].update(resolved.get("properties", {}))
        return sample_from_schema(merged, spec)

    enum = schema.get("enum")
    if enum:
        return enum[0]

    schema_type = schema.get("type")
    schema_format = schema.get("format")

    if schema_type == "object" or "properties" in schema:
        return {
            name: sample_from_schema(prop_schema, spec)
            for name, prop_schema in schema.get("properties", {}).items()
        }

    if schema_type == "array":
        return [sample_from_schema(schema.get("items", {}), spec)]

    if schema_type == "integer":
        return 1

    if schema_type == "number":
        return 1.0

    if schema_type == "boolean":
        return True

    if schema_type == "string":
        if schema_format == "uuid":
            return UUID_EXAMPLE
        if schema_format == "email":
            return "user@example.com"
        if schema_format == "date-time":
            return "2026-07-08T10:00:00Z"
        if schema_format == "binary":
            return ""
        return "string"

    return None


def make_url(path: str, operation: dict[str, Any]) -> dict[str, Any]:
    raw = "{{base_url}}" + path
    postman_path: list[str] = []
    variables: list[dict[str, str]] = []

    for segment in [part for part in path.split("/") if part]:
        if segment.startswith("{") and segment.endswith("}"):
            key = segment[1:-1]
            raw = raw.replace(segment, ":" + key)
            postman_path.append(":" + key)
            variables.append({"key": key, "value": PATH_VARIABLE_VALUES.get(key, UUID_EXAMPLE)})
        else:
            postman_path.append(segment)

    query: list[dict[str, str]] = []
    for parameter in operation.get("parameters", []):
        if parameter.get("in") == "query":
            key = parameter["name"]
            query.append(
                {
                    "key": key,
                    "value": QUERY_VALUES.get(key, sample_query_value(parameter)),
                    "description": parameter.get("description", ""),
                }
            )

    if query:
        raw += "?" + "&".join(f"{item['key']}={item['value']}" for item in query)

    url: dict[str, Any] = {
        "raw": raw,
        "host": ["{{base_url}}"],
        "path": postman_path,
    }
    if variables:
        url["variable"] = variables
    if query:
        url["query"] = query
    return url


def sample_query_value(parameter: dict[str, Any]) -> str:
    schema = parameter.get("schema", {})
    if schema.get("type") == "integer":
        return "1"
    if schema.get("type") == "boolean":
        return "true"
    if schema.get("format") == "uuid":
        return UUID_EXAMPLE
    return "string"


def make_body(method: str, path: str, operation: dict[str, Any], spec: dict[str, Any]) -> dict[str, Any] | None:
    custom = CUSTOM_BODIES.get((method, path))
    content = operation.get("requestBody", {}).get("content", {})

    if "multipart/form-data" in content:
        schema = resolve_ref(content["multipart/form-data"].get("schema", {}), spec)
        formdata = []
        for name, prop_schema in schema.get("properties", {}).items():
            prop_schema = resolve_ref(prop_schema, spec)
            if prop_schema.get("format") == "binary":
                formdata.append({"key": name, "type": "file", "src": []})
            else:
                value = {
                    "title": "Mutual NDA",
                    "description": "NDA requiring electronic signature.",
                }.get(name, sample_from_schema(prop_schema, spec))
                formdata.append({"key": name, "type": "text", "value": str(value)})
        return {"mode": "formdata", "formdata": formdata}

    if custom is not None:
        return {
            "mode": "raw",
            "raw": json.dumps(custom, indent=2),
            "options": {"raw": {"language": "json"}},
        }

    if "application/json" in content:
        schema = content["application/json"].get("schema", {})
        return {
            "mode": "raw",
            "raw": json.dumps(sample_from_schema(schema, spec), indent=2),
            "options": {"raw": {"language": "json"}},
        }

    return None


def request_needs_auth(path: str, operation: dict[str, Any]) -> bool:
    if path.startswith("/api/v1/health"):
        return False
    if path.startswith("/api/v1/signing"):
        return False
    if path in {
        "/api/v1/auth/login",
        "/api/v1/auth/refresh",
        "/api/v1/auth/password-reset/request",
        "/api/v1/auth/password-reset/confirm",
    }:
        return False
    return bool(operation.get("security"))


def test_script_for(method: str, path: str) -> list[str]:
    script = [
        'pm.test("Response is not a server error", function () {',
        "  pm.expect(pm.response.code).to.be.below(500);",
        "});",
        "let json = {};",
        "try { json = pm.response.json(); } catch (e) { json = {}; }",
        "const data = json.data || json;",
    ]

    if path == "/api/v1/auth/login" or path == "/api/v1/auth/refresh":
        script.extend(
            [
                "if (data.access_token) pm.collectionVariables.set('access_token', data.access_token);",
                "if (data.refresh_token) pm.collectionVariables.set('refresh_token', data.refresh_token);",
                "if (data.user && data.user.id) pm.collectionVariables.set('user_id', data.user.id);",
                "if (data.user && data.user.org_id) pm.collectionVariables.set('org_id', data.user.org_id);",
            ]
        )

    capture_map = {
        "/api/v1/organizations": "org_id",
        "/api/v1/users": "user_id",
        "/api/v1/roles": "role_id",
        "/api/v1/signatories": "signatory_id",
        "/api/v1/documents/upload": "document_id",
        "/api/v1/workflows": "workflow_id",
        "/api/v1/signatures/capture": "signature_id",
    }
    if method == "POST" and path in capture_map:
        script.append(f"if (data.id) pm.collectionVariables.set('{capture_map[path]}', data.id);")

    if path == "/api/v1/signing/{token}":
        script.append("if (data.step_id) pm.collectionVariables.set('step_id', data.step_id);")

    if path == "/api/v1/signatures/fields/{step_id}":
        script.extend(
            [
                "const fields = Array.isArray(data) ? data : [];",
                "if (fields.length && fields[0].id) pm.collectionVariables.set('signature_field_id', fields[0].id);",
            ]
        )

    return script


def make_item(method: str, path: str, operation: dict[str, Any], spec: dict[str, Any]) -> dict[str, Any]:
    headers = []
    body = make_body(method, path, operation, spec)
    if body and body.get("mode") == "raw":
        headers.append({"key": "Content-Type", "value": "application/json"})

    request: dict[str, Any] = {
        "method": method,
        "header": headers,
        "url": make_url(path, operation),
    }

    if body:
        request["body"] = body

    if not request_needs_auth(path, operation):
        request["auth"] = {"type": "noauth"}

    description = operation.get("description") or operation.get("summary") or ""

    return {
        "name": operation.get("summary") or f"{method} {path}",
        "request": request,
        "response": [],
        "event": [
            {
                "listen": "test",
                "script": {
                    "type": "text/javascript",
                    "exec": test_script_for(method, path),
                },
            }
        ],
        "description": description,
    }


def main() -> None:
    spec = app.openapi()
    folders: OrderedDict[str, dict[str, Any]] = OrderedDict()

    for path, path_item in spec["paths"].items():
        for method_lower, operation in path_item.items():
            if method_lower.upper() not in {"GET", "POST", "PUT", "PATCH", "DELETE"}:
                continue

            method = method_lower.upper()
            tag = (operation.get("tags") or ["Default"])[0]
            folders.setdefault(tag, {"name": tag, "item": []})
            folders[tag]["item"].append(make_item(method, path, operation, spec))

    collection = {
        "info": {
            "name": "Evolex eSign API - Complete Test Collection",
            "description": (
                "Import this collection into Postman. Run Authentication > Login first, "
                "then run list/create endpoints to populate collection variables."
            ),
            "schema": POSTMAN_SCHEMA,
        },
        "auth": {
            "type": "bearer",
            "bearer": [
                {
                    "key": "token",
                    "value": "{{access_token}}",
                    "type": "string",
                }
            ],
        },
        "variable": [
            {"key": key, "value": value, "type": "string"}
            for key, value in VARIABLES.items()
        ],
        "item": list(folders.values()),
    }

    with open(OUTPUT_FILE, "w", encoding="utf-8") as handle:
        json.dump(collection, handle, indent=2)
        handle.write("\n")

    print(f"Generated {OUTPUT_FILE} with {sum(len(folder['item']) for folder in folders.values())} requests.")


if __name__ == "__main__":
    main()
