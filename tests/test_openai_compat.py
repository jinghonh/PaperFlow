"""Regression tests for the same payload across preflight, reports and chat."""

import importlib
import sys
from types import SimpleNamespace

import pytest

import paperflow.providers as providers
from deployments.desktop import server
from deployments.desktop.shared import agents
from paperflow.providers.config import provider_base_url
from paperflow.providers.embedding import OpenAIEmbedding
from paperflow.providers.llm import OpenAILLM
from paperflow.providers.openai_compat import create_chat_completion

parser = importlib.import_module("agents.master-coordinator.scripts.llm_parser")
embed = importlib.import_module("skills.embedding.scripts.embed")


def client(create, base_url="https://api.openai.com/v1"):
    return SimpleNamespace(base_url=base_url, chat=SimpleNamespace(completions=SimpleNamespace(create=create)))


def completion(text):
    return SimpleNamespace(choices=[SimpleNamespace(message=SimpleNamespace(content=text), finish_reason="stop")])


@pytest.mark.parametrize("url", ["", "   ", "https://gateway.example/v1"])
def test_consistent_sdk_endpoints(monkeypatch, url):
    monkeypatch.setenv("OPENAI_BASE_URL", url)
    monkeypatch.setenv("OPENAI_API_KEY", "sk-test")
    monkeypatch.delenv("DASHSCOPE_BASE_URL", raising=False)
    monkeypatch.setattr(parser, "LLM_FALLBACK_DISABLED", False)
    monkeypatch.setattr(parser, "OpenAI", SimpleNamespace)
    monkeypatch.setitem(sys.modules, "openai", SimpleNamespace(OpenAI=SimpleNamespace))
    expected = url.strip() or "https://api.openai.com/v1"
    assert OpenAILLM("gpt-6-luna", "sk-test")._client.base_url == expected
    assert OpenAIEmbedding("sample", 32, "sk-test")._client.base_url == expected
    assert embed._get_openai_base_url() == expected
    assert parser._get_openai_client().base_url == expected
    assert provider_base_url("openai", "https://explicit.example") == "https://explicit.example"


def test_modern_model_preflight_stream_and_report(monkeypatch):
    calls = []

    def create(**kwargs):
        calls.append(kwargs)
        if kwargs.get("stream"):
            return [{"choices": []}, {"choices": [{"delta": {"content": "pong"}}]}]
        return completion('{"ok":true}' if "response_format" in kwargs else "pong")

    monkeypatch.setenv("PAPERFLOW_LLM_PROVIDER", "openai")
    monkeypatch.setenv("OPENAI_API_KEY", "sk-test")
    monkeypatch.setenv("PAPERFLOW_LLM_MODEL", "gpt-6-luna")
    monkeypatch.setenv("OPENAI_REASONING_EFFORT", "max")
    monkeypatch.setitem(sys.modules, "openai", SimpleNamespace(OpenAI=lambda **kwargs: client(create)))
    monkeypatch.setattr(parser, "_get_openai_client", lambda: client(create))

    assert agents.test_provider("llm")["response"] == "pong"
    assert "".join(providers.build_llm_provider().stream_generate("test", max_tokens=96)) == "pong"
    assert parser._generate_json_with_openai("test", "test", max_tokens=160) == {"ok": True}
    assert [c["max_completion_tokens"] for c in calls] == [64, 96, 160]
    assert calls[2]["response_format"] == {"type": "json_object"}
    assert all({"max_tokens", "temperature", "reasoning_effort"}.isdisjoint(c) for c in calls)


def test_legacy_and_compatible_gateway_retry(monkeypatch):
    calls = []
    monkeypatch.delenv("OPENAI_REASONING_EFFORT", raising=False)

    def create(**kwargs):
        calls.append(kwargs)
        if "max_tokens" in kwargs:
            raise ValueError("Unsupported parameter: max_tokens. Use max_completion_tokens instead.")
        if "temperature" in kwargs:
            raise ValueError("Unsupported value: temperature")
        return "ok"

    assert create_chat_completion(
        client(create), model="gateway/alias", messages=[], max_tokens=45, temperature=0, stream=True
    ) == "ok"
    assert len(calls) == 3
    assert calls[0]["max_tokens"] == 45
    assert calls[-1] == dict(model="gateway/alias", messages=[], max_completion_tokens=45, stream=True)


def test_modern_alias_on_legacy_client_switches_only_once():
    calls = []

    def create(**kwargs):
        calls.append(kwargs)
        if "max_completion_tokens" in kwargs:
            raise TypeError("unexpected keyword argument 'max_completion_tokens'")
        raise ValueError("Unsupported parameter: max_tokens")

    with pytest.raises(ValueError, match="max_tokens"):
        create_chat_completion(client(create), model="gpt-6-luna", messages=[], max_tokens=71, temperature=0)
    assert len(calls) == 2
    assert calls[1]["max_tokens"] == 71


@pytest.mark.parametrize("status", [401, 403, 429, 500])
def test_non_parameter_errors_never_trigger_compatibility_retries(status):
    calls = []

    def create(**kwargs):
        calls.append(kwargs)
        error = RuntimeError("Unsupported parameter: temperature")
        error.status_code = status
        raise error

    with pytest.raises(RuntimeError):
        create_chat_completion(client(create), model="gpt-4o-mini", messages=[], max_tokens=23, temperature=0)
    assert calls == [dict(model="gpt-4o-mini", messages=[], max_tokens=23, temperature=0)]


def test_no_stream_replay_after_output(monkeypatch):
    calls = []

    def create(**kwargs):
        calls.append(kwargs)
        yield {"choices": [{"delta": {"content": "partial"}}]}
        raise RuntimeError("unsupported parameter: max_completion_tokens")

    monkeypatch.setitem(sys.modules, "openai", SimpleNamespace(OpenAI=lambda **kwargs: client(create)))
    stream = OpenAILLM("gpt-6-luna", "sk-test").stream_generate("test")
    assert next(stream) == "partial"
    with pytest.raises(RuntimeError):
        next(stream)
    assert len(calls) == 1


def test_preflight_rejects_empty_output_and_sanitizes_errors(monkeypatch):
    provider = SimpleNamespace(name="openai", generate=lambda *a, **k: SimpleNamespace(text=" "))
    monkeypatch.setattr(providers, "build_llm_provider", lambda: provider)
    with pytest.raises(ValueError, match="未返回文本"):
        agents.test_provider("llm")

    class UnsupportedProtocol(Exception):
        pass

    def fail(*args, **kwargs):
        raise RuntimeError("Connection error. sk-sensitive") from UnsupportedProtocol("secret")

    provider.generate = fail
    with pytest.raises(ValueError, match="Base URL") as exc:
        server.POST_ROUTES["/api/provider-test"]({}, {"kind": "llm", "response_language": "en"})
    assert "secret" not in str(exc.value) and "sk-sensitive" not in str(exc.value)


def test_gateway_rejecting_json_mode_keeps_model_messages_and_budget():
    calls = []

    def create(**kwargs):
        calls.append(kwargs)
        if "response_format" in kwargs:
            raise ValueError("json_object is not supported")
        return "ok"

    assert create_chat_completion(
        client(create), model="gpt-6-luna", messages=[], max_tokens=500, temperature=0, json_object=True
    ) == "ok"
    assert len(calls) == 2
    assert calls[1] == {"model":"gpt-6-luna", "messages":[], "max_completion_tokens":500}


def test_empty_choices_are_not_a_successful_connection(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "sk-test")
    monkeypatch.setenv("PAPERFLOW_LLM_PROVIDER", "openai")
    monkeypatch.setitem(sys.modules, "openai", SimpleNamespace(OpenAI=lambda **k: client(lambda **params: {"choices": []})))
    with pytest.raises(ValueError, match="no text"):
        agents.test_provider("llm", response_language="en")
