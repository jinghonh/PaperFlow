import json

import pytest
import requests

from deployments.desktop import server
from deployments.desktop.shared import agents, model_catalog


class Page:
    def __init__(self, payload, status=200):
        self.status_code = status
        self.payload = payload

    def __enter__(self):
        return self

    def __exit__(self, *args):
        pass

    def iter_content(self, chunk_size):
        yield json.dumps(self.payload).encode()


@pytest.fixture
def catalog(monkeypatch, tmp_path):
    path = tmp_path / ".env"
    path.write_text("OPENAI_API_KEY=stored-secret\nOPENAI_BASE_URL=https://gateway.example/api/v1/\n"
                    "ANTHROPIC_API_KEY=claude-secret\nOLLAMA_BASE_URL=http://localhost:11434\n")
    monkeypatch.setattr(agents, "ENV_PATH", path)
    monkeypatch.setattr(agents, "_ENV_FILE_CACHE", None)
    calls, pages = [], []

    def get(url, **kwargs):
        calls.append((url, kwargs))
        page = pages.pop(0)
        if isinstance(page, Exception):
            raise page
        return page

    monkeypatch.setattr(requests, "get", get)
    return calls, pages


def query(provider, **body):
    return server.POST_ROUTES["/api/provider-models"]({}, {"provider": provider, **body})


def test_openai_uses_saved_credentials_paginates_and_deduplicates(catalog):
    calls, pages = catalog
    original = agents.ENV_PATH.read_bytes()
    pages.extend([
        Page({"data": [{"id": "my/llm"}, {"id": "my/llm"}, {"id": "bad\nfield"}, None],
              "has_more": True, "last_id": "my/llm"}),
        Page({"data": [{"id": "my/llm"}, {"id": "embed-1"}, {"id": "stored-secret"}]}),
    ])
    result = query("openai")
    assert result == {"provider": "openai", "models": ["my/llm", "embed-1"]}
    assert agents.ENV_PATH.read_bytes() == original
    assert len(calls) == 2
    for url, args in calls:
        assert url == "https://gateway.example/api/v1/models"
        assert args["allow_redirects"] is False
        assert args["headers"]["Authorization"] == "Bearer stored-secret"
        assert "stored-secret" not in url
    assert calls[0][1]["params"] == {}
    assert calls[1][1]["params"] == {"after": "my/llm"}


def test_draft_key_for_the_same_gateway_is_not_persisted(catalog):
    calls, pages = catalog
    pages.append(Page({"data": [{"id":"models/new"}]}))
    original = agents.ENV_PATH.read_bytes()
    assert query("openai", base_url="https://gateway.example/api/v1", api_key="new-secret")["models"]
    assert calls[0][1]["headers"]["Authorization"] == "Bearer new-secret"
    assert agents.ENV_PATH.read_bytes() == original


def test_reject_changed_target_even_if_client_bypasses_ui(catalog):
    calls, _ = catalog
    original = agents.ENV_PATH.read_bytes()
    assert query("openai", base_url="https://unrelated.example")["reason"] == "endpoint_changed"
    with pytest.raises(ValueError):
        agents.save_settings({"OPENAI_BASE_URL":"https://unrelated.example", "OPENAI_API_KEY":"***"})
    with pytest.raises(ValueError):
        agents.save_settings({"PAPERFLOW_LLM_MODEL":"name\nOPENAI_BASE_URL=https://unrelated.example"})
    with pytest.raises(ValueError):
        query("unknown")
    assert not calls
    assert agents.ENV_PATH.read_bytes() == original


def test_anthropic_header_and_cursor(catalog):
    calls, pages = catalog
    pages.extend([Page({"data": [{"id": "claude-a"}], "has_more": True, "last_id":"a"}),
                  Page({"data": [{"id": "claude-b"}]})])
    assert query("anthropic")["models"] == ["claude-a","claude-b"]
    assert calls[0][0] == "https://api.anthropic.com/v1/models"
    assert calls[0][1]["headers"]["x-api-key"] == "claude-secret"
    assert calls[0][1]["headers"]["anthropic-version"]
    assert calls[1][1]["params"]["after_id"] == "a"


def test_ollama_installed_tags_without_keys(catalog):
    calls, pages = catalog
    pages.append(Page({"models": [{"name":"qwen:7b"}, {"model":"nomic-embed-text:latest"}]}))
    assert query("ollama")["models"] == ["qwen:7b","nomic-embed-text:latest"]
    assert calls[0][0] == "http://localhost:11434/api/tags"
    assert calls[0][1]["headers"] == {"Accept":"application/json"}


@pytest.mark.parametrize("page,reason", [
    (Page({}, 302), "bad_endpoint"),
    (Page({"error":"stored-secret"}, 403), "unauthorized"),
    (Page({}, 429), "rate_limited"),
    (Page({}, 503), "unavailable"),
    (Page({"data":[]}), "empty"),
    (Page({"not_data":[]}), "invalid_response"),
    (requests.Timeout("stored-secret"), "timeout"),
    (requests.ConnectionError("stored-secret"), "unavailable"),
])
def test_safe_provider_errors(catalog, page, reason):
    _, pages = catalog
    pages.append(page)
    assert query("openai") == {"provider":"openai", "models":[], "reason":reason}


def test_missing_credentials_and_invalid_urls_skip_network(catalog):
    calls, _ = catalog
    assert query("anthropic", api_key="")["reason"] == "missing_key"
    for url in ["file:///path", "https://test:pwd@host", "https://host?key=secret"]:
        assert model_catalog.list_models("openai", url, "test-key")["reason"] == "bad_endpoint"
    assert calls == []
