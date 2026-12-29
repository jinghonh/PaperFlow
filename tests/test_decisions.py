"""Offline integration checks for typed judgments, dispatch, and settings."""

import importlib
import json
import os
from unittest.mock import Mock

import pytest
import requests

from deployments.desktop import server
from deployments.desktop.shared import agents
from paperflow import decisions
from paperflow.providers import decision
from paperflow.providers.decision import Question


@pytest.fixture(autouse=True)
def isolated(monkeypatch, tmp_path):
    for key in decision.KEYS:
        monkeypatch.setenv(key, "")
    monkeypatch.setattr(agents, "ENV_PATH", tmp_path / ".env")
    monkeypatch.setattr(agents, "_ENV_FILE_CACHE", None)
    monkeypatch.setenv("OPENAI_API_KEY", "private-llm-key")
    monkeypatch.setenv("PAPERFLOW_DECISION_ENABLED", "true")
    monkeypatch.setenv("PAPERFLOW_DECISION_FEATURES", ",".join(decision.FEATURES))
    monkeypatch.setattr(requests, "post", Mock(side_effect=AssertionError("unexpected network call")))


def respond(monkeypatch, body, status=200):
    response = Mock(status_code=status)
    response.json.return_value = body
    post = Mock(return_value=response)
    monkeypatch.setattr(requests, "post", post)
    return post


def choice(value, confidence=0.9):
    return {"type": "choice", "choice": value, "confidence": confidence}


def noul(p):
    return {"type": "noul", "noul": p}


@pytest.mark.parametrize(
    "provider,expected",
    [
        ("clef", "http://127.0.0.1:11434/v1/systemone"),
        ("jev", "https://api.typesafe.ai/v1/systemone"),
        ("openai", "https://api.openai.com/v1/decisions"),
        ("systemone", "http://localhost:8000/v1/systemone"),
    ],
)
def test_provider_protocols(monkeypatch, provider, expected):
    monkeypatch.setenv("PAPERFLOW_DECISION_PROVIDER", provider)
    if provider == "systemone":
        monkeypatch.setenv("PAPERFLOW_DECISION_BASE_URL", expected)
        monkeypatch.setenv("PAPERFLOW_DECISION_MODEL", "local")
    else:
        monkeypatch.setenv("PAPERFLOW_DECISION_API_KEY", "independent")
    questions = {
        "topic": Question("Topic?", {"a": "ML", "b": "Art"}),
        "useful": Question("Useful?"),
        "fit": Question("Fit?", ("low", "mid", "high")),
    }
    results = {
        "topic": {**choice("a"), "probabilities": {"a": 0.97, "b": 0.03}},
        "useful": noul(0.07),
        "fit": {"type": "score", "score": 1.6, "confidence": 0.8},
    }
    if provider == "openai":
        results["topic"]["probabilities"] = [
            {"value": "b", "probability": 0.03},
            {"value": "a", "probability": 0.97},
        ]
        results["useful"] = {"type": "predicate", "probability": 0.07}
        results = [dict(name=k, **v) for k, v in reversed(list(results.items()))]
    post = respond(monkeypatch, {"answers": results})
    answers = decision.build_decision_provider("route").decide({"input": "example"}, questions)
    assert {k: a.value for k, a in answers.items()} == {"topic": "a", "useful": 0.07, "fit": 1.6}
    assert answers["topic"].probabilities == {"a": 0.97, "b": 0.03}
    assert post.call_args.args[0] == expected
    kwargs = post.call_args.kwargs
    assert kwargs["headers"] == ({} if provider == "systemone" else {"Authorization": "Bearer independent"})
    assert not kwargs["allow_redirects"]
    payload = kwargs["json"]
    if provider == "openai":
        assert payload["model"] == "gpt-6-luna"
        assert "input" in payload and "state" not in payload
        assert payload["questions"][0]["choices"][0] == {"value": "a", "description": "ML"}
        assert payload["questions"][1]["type"] == "predicate"
        assert payload["questions"][2]["levels"][1]["description"] == "mid"
    else:
        assert "state" in payload
        assert payload["questions"]["useful"]["type"] == "noul"
        assert payload["questions"]["topic"]["criteria"]["a"] == "ML"


def test_draft_test_save_mask_and_destination_change(monkeypatch):
    endpoint = "https://api.cloudflare.com/client/v4/accounts/abc/ai/run/@cf/cloudflare/clef-flash"
    values = {
        "PAPERFLOW_DECISION_BASE_URL": endpoint,
        "PAPERFLOW_DECISION_API_KEY": "decision-secret",
        "PAPERFLOW_DECISION_ENABLED": "false",
        "PAPERFLOW_DECISION_FEATURES": "route",
    }
    post = respond(monkeypatch, {"result": {"answers": {"topic": choice("ml")}}})
    response = server.POST_ROUTES["/api/provider-test"]({}, {"kind": "decision", "values": values})
    assert response["choice"] == "ml" and post.call_args.args[0] == endpoint
    assert not agents.ENV_PATH.exists()
    assert os.environ["PAPERFLOW_DECISION_API_KEY"] == ""
    saved = agents.save_settings(values)
    if os.name == "posix":
        assert agents.ENV_PATH.stat().st_mode & 0o077 == 0
    assert "decision-secret" not in json.dumps(saved)
    assert saved["env"]["PAPERFLOW_DECISION_API_KEY"] == "***"
    assert decision.build_decision_provider("route") is None
    agents.save_settings({"PAPERFLOW_DECISION_API_KEY": "***", "PAPERFLOW_DECISION_ENABLED": "true"})
    assert decision.load_decision_config().api_key == "decision-secret"
    assert decision.build_decision_provider("route")
    assert not decision.build_decision_provider("reading")
    assert os.environ["OPENAI_API_KEY"] == "private-llm-key"
    with pytest.raises(ValueError):
        agents.test_provider("decision", {"PAPERFLOW_DECISION_BASE_URL": "https://changed.test/v1"})
    with pytest.raises(ValueError):
        agents.save_settings({"PAPERFLOW_DECISION_THRESHOLD": "nan"})
    with pytest.raises(ValueError):
        agents.save_settings({"PAPERFLOW_DECISION_API_KEY": "bad\nOPENAI_API_KEY=bad"})
    assert post.call_count == 1


def test_explicit_scope_overrides_route(monkeypatch):
    route = agents._question_route
    assert route("hello", "profile", [])[0] == "wiki"
    assert route("hello", "recent", [])[0] == "wiki"
    assert route("@paper", "all", [])[0] == "wiki"
    assert route("hello", "all", [{"id": "p"}])[0] == "wiki"
    monkeypatch.setenv("PAPERFLOW_DECISION_ENABLED", "false")
    assert route("比较 CNN 和 Transformer", "all", [])[0] == "wiki"
    monkeypatch.setenv("PAPERFLOW_DECISION_ENABLED", "true")
    respond(monkeypatch, {"answers": {"route": choice("direct")}})
    assert route("比较 CNN 和 Transformer", "all", []) == ("direct", "decision_direct")
    respond(monkeypatch, {"answers": {"route": choice("recent")}})
    assert route("上周读过的那篇用了什么数据集？", "all", []) == ("wiki", "decision_recent")


@pytest.mark.parametrize(
    "answer",
    [
        choice("unlisted"),
        choice("direct", 0.6),
        choice("direct", 1.1),
        choice("direct", float("nan")),
        {"type": "refusal"},
        {},
        None,
    ],
)
def test_bad_answers_preserve_original_rules(monkeypatch, answer):
    respond(monkeypatch, {"answers": {"route": answer}})
    assert agents._question_route("我的论文", "all", []) == ("wiki", "local_research_context")


def test_timeout_and_http_failure(monkeypatch):
    monkeypatch.setattr(requests, "post", Mock(side_effect=requests.Timeout("private details")))
    assert decisions.route("text") is None
    with pytest.raises(ValueError, match="connection failed") as exc:
        agents.test_provider("decision")
    assert "private details" not in str(exc.value)
    respond(monkeypatch, {}, 401)
    assert decisions.route("text") is None
    with pytest.raises(ValueError, match="HTTP 401"):
        agents.test_provider("decision")


def test_wiki_only_reranks_visible_unpinned_nodes(monkeypatch):
    wiki = agents.wiki_answer
    nodes = [{"node_id": key, "body": key} for key in ("hidden", "a", "pinned", "b")]
    monkeypatch.setattr(wiki.wiki_db, "embed_nodes_for_user", lambda *a, **k: None)
    monkeypatch.setattr(wiki.wiki_db, "search_nodes", lambda *a, **k: nodes)
    post = respond(monkeypatch, {"answers": {"d0": noul(0.01), "d1": noul(0.98)}})
    hits, _ = wiki._prepare_hits("u", "question", 2, [nodes[2]], {"a", "pinned", "b"})
    assert [n["node_id"] for n in hits] == ["pinned", "b"]
    state = post.call_args.kwargs["json"]["state"]
    assert "hidden" not in state and "pinned" not in state


def test_rank_budget_must_read_and_persisted_scores(monkeypatch, tmp_path):
    daily = agents.daily_agent
    monkeypatch.setenv("PAPERFLOW_DECISION_LIMIT", "2")
    monkeypatch.setattr(daily, "calculate_paper_score", lambda p, *_: p["base"])
    monkeypatch.setattr(daily, "compute_relevance_signal", lambda *args: 0.7)
    monkeypatch.setattr(daily, "is_must_read", lambda p, _: p["title"] == "locked")
    monkeypatch.setattr(daily, "ingest_pushed_paper_to_wiki", lambda **kw: None)
    monkeypatch.setattr(agents.db_ops, "DB_PATH", tmp_path / "rank.db")
    agents.db_ops.init_db()
    papers = [
        {"title": name, "base": base, "embedding": [0.2, 0.1]}
        for name, base in (("locked", 0.1), ("first", 0.55), ("second", 0.50), ("third", 0.41))
    ]
    profile = {"core_directions": {"research": 1}, "user_id": "private-id"}
    weights = {"push_target_count": 2, "push_max_count": 2}
    post = respond(
        monkeypatch,
        {
            "answers": {
                "fit_p0": {"type": "score", "score": 0, "confidence": 0.95},
                "fit_p1": {"type": "score", "score": 4, "confidence": 0.9},
                "read_p1": choice("deep"),
            }
        },
    )
    result = daily.sort_and_categorize(papers, profile, weights)
    assert [i.paper["title"] for i in result] == ["locked", "second"]
    state = post.call_args.kwargs["json"]["state"]
    assert not any(x in state for x in ("third", "locked", "embedding", "private-id"))
    daily._save_push_batch("user", "batch", result, {})
    saved = agents.db_ops.get_push_papers("batch", user_id="user")["papers"][1]
    assert saved["score"] == 0.50 and saved["ranking_score"] == 0.60
    assert agents._paper_card(saved, 2)["metadata"]["decision"]["reading"] == "deep"
    signature = daily.daily_settings_signature(profile, weights)
    monkeypatch.setenv("PAPERFLOW_DECISION_ENABLED", "false")
    assert signature != daily.daily_settings_signature(profile, weights)
    assert daily.sort_and_categorize(papers, profile, weights)[1].paper["title"] == "first"


def test_preference_and_interest_guards(monkeypatch):
    coordinator = importlib.import_module("agents.master-coordinator.main")
    profile = {"core_directions": {"retrieval": 1}}
    respond(monkeypatch, {"answers": {"intent": choice("temporary")}})
    assert coordinator.parse_profile_update_request("不是不喜欢 retrieval，只是最近没时间", profile) is None
    respond(monkeypatch, {"answers": {"intent": choice("increase")}})
    result = coordinator.parse_profile_update_request("retrieval is my newfound passion", profile)
    assert result["direction"] == "increase"
    respond(monkeypatch, {"answers": {"t0": noul(0.02), "t1": noul(0.9)}})
    assert decisions.unsupported_topics("I like B, not A", ["A", "B"]) == {"A"}
    respond(monkeypatch, {"answers": {"trend": choice("exploring")}})
    profile["drift_state"] = {
        "status": "shifting",
        "top_shift_topics": ["a"],
        "long_term_topics": {"b": 1},
        "short_term_topics": {"a": 1},
    }
    assert decisions.drift_multiplier(profile) == 0.5


def test_report_and_notes(monkeypatch):
    post = respond(monkeypatch, {"answers": {"reading": choice("deep"), "support": noul(0.05)}})
    paper = {"title": "A", "abstract": "Evidence", "category": "maybe_interested"}
    payload = {"one_sentence_summary": "Claim"}
    payload["decision_checks"] = decisions.report_checks(paper, {}, payload, None)
    report = agents.reading_agent.generate_reading_report(paper, {}, payload)
    assert "原文核实" in report and "推荐阅读" in report
    assert "Claim" in post.call_args.kwargs["json"]["state"]
    respond(monkeypatch, {"answers": {"risk": noul(0.97)}})
    assert decisions.notes_review("-lots of lines") == 0.97


def test_optional_llm_vote_only_accepts_agreement(monkeypatch):
    from paperflow.providers import llm

    monkeypatch.setenv("PAPERFLOW_DECISION_FALLBACK", "llm")
    reviewer = Mock()
    reviewer.name = "configured"
    reviewer.generate.return_value.text = '{"route":"wiki"}'
    monkeypatch.setattr(llm, "build_llm_provider", lambda: reviewer)
    respond(monkeypatch, {"answers": {"route": choice("direct", 0.55)}})
    assert decisions.route("compare two papers") is None
    reviewer.generate.return_value.text = '{"route":"direct"}'
    assert decisions.route("compare two papers") == "direct"
    respond(monkeypatch, {"answers": {"route": {"type": "refusal"}}})
    assert decisions.route("compare two papers") is None
    assert reviewer.generate.call_count == 2
