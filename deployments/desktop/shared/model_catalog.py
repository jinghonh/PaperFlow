"""Read provider model IDs without making inference calls or forwarding redirects."""

from __future__ import annotations

import json
import time
from urllib.parse import urlsplit

import requests

from paperflow.providers.config import PROVIDER_BASE_URLS as DEFAULTS
from paperflow.providers.llm import _is_placeholder

_MAX_BYTES = 4 * 1024 * 1024
_MAX_PAGES = 10


class CatalogError(Exception):
    """Only these short codes can cross the HTTP boundary."""


def _endpoint(provider: str, base: str) -> str:
    try:
        url = urlsplit(base)
        valid = (
            url.scheme in ("http", "https")
            and url.hostname
            and url.port != 0
            and url.username is None
            and not url.query
            and not url.fragment
            and not any(c.isspace() or c in "\\\x00" for c in base)
        )
    except ValueError:
        valid = False
    if not valid:
        raise CatalogError("bad_endpoint")
    if provider == "ollama":
        return base + "/api/tags"
    if provider == "anthropic" and not base.endswith("/v1"):
        return base + "/v1/models"
    return base + "/models"


def _page(url: str, headers: dict, params: dict, deadline: float) -> dict:
    remaining = deadline - time.monotonic()
    if remaining <= 0:
        raise CatalogError("timeout")
    with requests.get(
        url, headers=headers, params=params, timeout=(min(3, remaining), min(6, remaining)),
        allow_redirects=False, stream=True,
    ) as response:
        code = response.status_code
        if code in (401, 403):
            raise CatalogError("unauthorized")
        if code == 429:
            raise CatalogError("rate_limited")
        if code in (404, 405) or 300 <= code < 400:
            raise CatalogError("bad_endpoint")
        if code != 200:
            raise CatalogError("unavailable")
        body = bytearray()
        for chunk in response.iter_content(chunk_size=65536):
            if time.monotonic() > deadline:
                raise CatalogError("timeout")
            if len(body) + len(chunk) > _MAX_BYTES:
                raise CatalogError("invalid_response")
            body.extend(chunk)
    return json.loads(body)


def _valid_id(value: object, key: str) -> bool:
    # These names can later be selected for a single-line .env setting.
    return (
        isinstance(value, str) and 0 < len(value) <= 512 and value.isprintable()
        and not any(c.isspace() or c in "#'\"\\" for c in value)
        and value != key and (len(key) < 8 or key not in value)
    )


def list_models(provider: str, base_url: str, api_key: str) -> dict:
    """Return only selectable IDs and a safe failure reason, never upstream text."""
    if provider not in DEFAULTS:
        raise ValueError("Unsupported model provider.")
    base = (base_url or DEFAULTS[provider]).rstrip("/")
    headers = {"Accept": "application/json"}
    ids = {}
    result = {"provider": provider, "models": []}
    try:
        url = _endpoint(provider, base)
        if provider != "ollama":
            if _is_placeholder(api_key) or api_key == "***":
                raise CatalogError("missing_key")
            if not api_key.isascii() or not api_key.isprintable():
                raise CatalogError("unauthorized")
            if provider == "anthropic":
                headers.update({"x-api-key": api_key, "anthropic-version": "2023-06-01"})
            else:
                headers["Authorization"] = "Bearer " + api_key
        params = {}
        if provider == "anthropic":
            params["limit"] = 100
        seen = set()
        deadline = time.monotonic() + 10
        for _ in range(_MAX_PAGES):
            payload = _page(url, headers, params.copy(), deadline)
            if not isinstance(payload, dict):
                raise CatalogError("invalid_response")
            items = payload.get("models" if provider == "ollama" else "data")
            if not isinstance(items, list):
                raise CatalogError("invalid_response")
            for row in items:
                if not isinstance(row, dict):
                    continue
                name = (row.get("name") or row.get("model")) if provider == "ollama" else row.get("id")
                if _valid_id(name, api_key):
                    ids[name] = None
            if provider == "ollama" or payload.get("has_more") is not True:
                break
            cursor = payload.get("last_id")
            if not _valid_id(cursor, api_key) or cursor in seen:
                raise CatalogError("invalid_response")
            seen.add(cursor)
            params["after_id" if provider == "anthropic" else "after"] = cursor
        else:
            result["partial"] = True
        result["models"] = list(ids)
        if not ids:
            result["reason"] = "empty"
    except CatalogError as exc:
        result["reason"] = str(exc)
    except requests.Timeout:
        result["reason"] = "timeout"
    except requests.RequestException:
        result["reason"] = "unavailable"
    except (ValueError, RecursionError):
        result["reason"] = "invalid_response"
    return result
