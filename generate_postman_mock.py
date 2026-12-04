import json
import sys
import os
from unittest.mock import MagicMock

# Patch pydantic's import_email_validator before importing the app
import pydantic.networks
pydantic.networks.import_email_validator = MagicMock()

sys.path.insert(0, os.path.abspath("."))

from app.main import app

openapi = app.openapi()

postman_collection = {
    "info": {
        "name": "Evolex eSign API",
        "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
    },
    "variable": [
        {
            "key": "base_url",
            "value": "http://localhost:8000",
            "type": "string"
        },
        {
            "key": "access_token",
            "value": "",
            "type": "string"
        }
    ],
    "item": []
}

def resolve_ref(ref_str, openapi_components):
    parts = ref_str.split('/')
    ref = openapi_components
    for part in parts[1:]:
        ref = ref.get(part, {})
    return ref

def generate_sample_from_schema(schema, openapi_components):
    if "$ref" in schema:
        schema = resolve_ref(schema["$ref"], openapi_components)

    type_ = schema.get("type", "object")

    if type_ == "object":
        sample = {}
        properties = schema.get("properties", {})
        for prop, prop_schema in properties.items():
            sample[prop] = generate_sample_from_schema(prop_schema, openapi_components)
        return sample
    elif type_ == "array":
        items_schema = schema.get("items", {})
        return [generate_sample_from_schema(items_schema, openapi_components)]
    elif type_ == "string":
        if schema.get("format") == "uuid":
            return "123e4567-e89b-12d3-a456-426614174000"
        if schema.get("format") == "email":
            return "user@example.com"
        if schema.get("format") == "date-time":
            return "2023-01-01T00:00:00Z"
        return "string"
    elif type_ == "integer":
        return 0
    elif type_ == "number":
        return 0.0
    elif type_ == "boolean":
        return True
    
    # Check for anyOf
    if "anyOf" in schema:
        return generate_sample_from_schema(schema["anyOf"][0], openapi_components)
    
    return None

tags_map = {}

paths = openapi.get("paths", {})
for path, methods in paths.items():
    for method, operation in methods.items():
        if method.lower() not in ["get", "post", "put", "patch", "delete"]:
            continue
            
        tags = operation.get("tags", ["Default"])
        tag = tags[0]
        
        if tag not in tags_map:
            tags_map[tag] = {
                "name": tag,
                "item": []
            }
            
        postman_request = {
            "name": operation.get("summary", path),
            "request": {
                "method": method.upper(),
                "header": [],
                "url": {
                    "raw": "{{base_url}}" + path,
                    "host": [
                        "{{base_url}}"
                    ],
                    "path": [p for p in path.split('/') if p]
                }
            },
            "response": []
        }
        
        # Determine Path Variables
        path_vars = []
        for p in path.split('/'):
            if p.startswith('{') and p.endswith('}'):
                var_name = p[1:-1]
                path_vars.append({
                    "key": var_name,
                    "value": "string"
                })
                # Update raw URL to use postman syntax
                postman_request["request"]["url"]["raw"] = postman_request["request"]["url"]["raw"].replace(p, ":" + var_name)
                # Update path array
                path_idx = postman_request["request"]["url"]["path"].index(p)
                postman_request["request"]["url"]["path"][path_idx] = ":" + var_name
                
        if path_vars:
            postman_request["request"]["url"]["variable"] = path_vars
            
        # Determine Query Parameters
        query_params = []
        for param in operation.get("parameters", []):
            if param.get("in") == "query":
                query_params.append({
                    "key": param.get("name"),
                    "value": "string", # default placeholder
                    "description": param.get("description", "")
                })
        
        if query_params:
            postman_request["request"]["url"]["query"] = query_params
            
        # Determine Auth
        security = operation.get("security", [])
        requires_auth = False
        for sec in security:
            if "OAuth2PasswordBearer" in sec or "HTTPBearer" in sec or "bearerAuth" in sec:
                requires_auth = True
                
        if requires_auth:
            postman_request["request"]["auth"] = {
                "type": "bearer",
                "bearer": [
                    {
                        "key": "token",
                        "value": "{{access_token}}",
                        "type": "string"
                    }
                ]
            }

        # Determine Request Body
        request_body = operation.get("requestBody", {})
        if request_body:
            content = request_body.get("content", {})
            if "application/json" in content:
                schema = content["application/json"].get("schema", {})
                sample = generate_sample_from_schema(schema, openapi)
                
                postman_request["request"]["header"].append({
                    "key": "Content-Type",
                    "value": "application/json"
                })
                postman_request["request"]["body"] = {
                    "mode": "raw",
                    "raw": json.dumps(sample, indent=4),
                    "options": {
                        "raw": {
                            "language": "json"
                        }
                    }
                }
            elif "multipart/form-data" in content:
                schema = content["multipart/form-data"].get("schema", {})
                if "$ref" in schema:
                    schema = resolve_ref(schema["$ref"], openapi)
                
                form_data = []
                for prop_name, prop_schema in schema.get("properties", {}).items():
                    prop_type = prop_schema.get("type")
                    prop_format = prop_schema.get("format")
                    
                    if prop_type == "string" and prop_format == "binary":
                        form_data.append({
                            "key": prop_name,
                            "type": "file",
                            "src": []
                        })
                    else:
                        form_data.append({
                            "key": prop_name,
                            "type": "text",
                            "value": str(generate_sample_from_schema(prop_schema, openapi))
                        })
                        
                postman_request["request"]["body"] = {
                    "mode": "formdata",
                    "formdata": form_data
                }
        elif "application/x-www-form-urlencoded" in operation.get("requestBody", {}).get("content", {}):
            # typically login form
            content = operation["requestBody"]["content"]["application/x-www-form-urlencoded"]
            schema = content.get("schema", {})
            if "$ref" in schema:
                schema = resolve_ref(schema["$ref"], openapi)
                
            form_data = []
            for prop_name, prop_schema in schema.get("properties", {}).items():
                form_data.append({
                    "key": prop_name,
                    "value": "string",
                    "type": "text"
                })
            postman_request["request"]["body"] = {
                "mode": "urlencoded",
                "urlencoded": form_data
            }

        # Events / Tests
        events = []
        if path == "/api/v1/auth/login" or "login" in path.lower() or "token" in path.lower():
            events.append({
                "listen": "test",
                "script": {
                    "exec": [
                        'pm.test("Status code is successful", function () {',
                        '    pm.expect(pm.response.code).to.be.oneOf([200, 201]);',
                        '});',
                        'if (pm.response.code === 200 || pm.response.code === 201) {',
                        '    var json = pm.response.json();',
                        '    if (json.access_token) {',
                        '        pm.environment.set("access_token", json.access_token);',
                        '    }',
                        '}'
                    ],
                    "type": "text/javascript"
                }
            })
        elif method.upper() == "DELETE":
            events.append({
                "listen": "test",
                "script": {
                    "exec": [
                        'pm.test("Status code is successful", function () {',
                        '    pm.expect(pm.response.code).to.be.oneOf([200, 202, 204]);',
                        '});'
                    ],
                    "type": "text/javascript"
                }
            })
        else:
            events.append({
                "listen": "test",
                "script": {
                    "exec": [
                        'pm.test("Status code is successful", function () {',
                        '    pm.expect(pm.response.code).to.be.oneOf([200, 201]);',
                        '});'
                    ],
                    "type": "text/javascript"
                }
            })
            
        postman_request["event"] = events

        tags_map[tag]["item"].append(postman_request)

for tag in tags_map.values():
    postman_collection["item"].append(tag)

with open("postman_collection.json", "w", encoding="utf-8") as f:
    json.dump(postman_collection, f, indent=4)

print("Collection generated successfully.")
