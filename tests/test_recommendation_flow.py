"""Offline regression tests spanning the daily, feedback and reading workflows."""

import os
import runpy
import socket
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import Mock

import pytest
import yaml


def _offline(*args, **kwargs):
    raise AssertionError("Unexpected network operation")


@pytest.fixture
def app(tmp_path, monkeypatch):
    for key in tuple(os.environ):
        if key.startswith(("PAPERFLOW_", "FEISHU_", "EMBEDDING_")):
            monkeypatch.delenv(key)
    for key, value in {
        "PYTHON_DOTENV_DISABLED": "1",
        "PAPERFLOW_HOME": str(tmp_path),
        "PAPERFLOW_DB_PATH": str(tmp_path / "review.db"),
        "PAPERFLOW_LLM_PROVIDER": "mock",
        "PAPERFLOW_EMBED_PROVIDER": "hash",
        "PAPERFLOW_READING_REPORTS_DIR": str(tmp_path / "reports"),
        "PAPERFLOW_PDF_DIR": str(tmp_path / "pdf"),
        "PAPERFLOW_RELEVANCE_THRESHOLD": "60",
        "PAPERFLOW_WIKI_INGEST": "false",
    }.items():
        monkeypatch.setenv(key, value)
    monkeypatch.setattr(socket.socket, "connect", _offline)
    from deployments.desktop.shared import agents

    monkeypatch.setattr(agents, "ENV_PATH", tmp_path / ".env")
    monkeypatch.setattr(
        agents.daily_agent.embedding_service_module, "DEFAULT_CACHE_DIR", tmp_path / "vectors"
    )
    monkeypatch.setattr(agents.db_ops, "DB_PATH", tmp_path / "review.db")
    agents.db_ops.init_db()
    for user in ("alice", "bob"):
        agents.db_ops.create_profile(user, _profile(user))
    return agents


def _profile(user):
    return {
        "user_id": user,
        "version": "0.1",
        "core_directions": {"retrieval": 0.5},
        "topic_weights": {"retrieval": 0.5},
        "must_read": {"keywords": ["retrieval"]},
    }


def _paper(title):
    return {
        "title": title,
        "authors": ["Test Author"],
        "topics": ["retrieval"],
        "embedding": [0.4, 0.6],
        "publish_date": "2026-05-04",
    }


def _push(app, monkeypatch, user="alice", *, empty=False):
    daily = app.daily_agent
    paper = _paper(f"Paper for {user}")
    scores = [] if empty else [daily.PaperWithScore(paper, 0.8, "high_relevant")]
    monkeypatch.setattr(daily, "fetch_and_process_papers", lambda **kw: [paper])
    monkeypatch.setattr(daily, "sort_and_categorize", lambda *a, **kw: scores)
    return app.run_daily_push(
        user,
        days=1,
        limit_per_source=30,
        arxiv_categories=["cs.AI"],
        conferences=[],
        journals=[],
        target_date=datetime.now(timezone.utc).date().isoformat(),
    )


@pytest.mark.parametrize("opt_in", [False, True])
def test_feedback_requires_opt_in_for_feishu(app, monkeypatch, opt_in):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    send = Mock()
    monkeypatch.setattr(app.feedback_agent.feishu_reporter, "send_text", send)
    generate = Mock(return_value=[])
    monkeypatch.setattr(app.reading_agent, "create_reading_report", generate)
    monkeypatch.setenv("FEISHU_USER_ID", "test_only")
    monkeypatch.setattr(
        sys,
        "argv",
        [
            "feedback",
            "--user-id",
            "alice",
            "--push-id",
            pid,
            "--reply",
            "1",
        ]
        + (["--send-feishu"] if opt_in else []),
    )
    runpy.run_path(app.feedback_agent.__file__, run_name="__main__")
    assert send.call_count == int(opt_in)
    assert generate.call_count == int(opt_in)


def test_retry_failure_preserves_last_report(app, monkeypatch, tmp_path):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    raw = app.db_ops.get_push_papers(pid)["papers"][0]
    paper = app.reading_agent._normalize_paper(raw)
    with app._reading_agent_output_env_patch():
        path = Path(
            app.reading_agent._save_reading_report_markdown(
                user_id="alice",
                paper=paper,
                report_content="Original notes",
                report_payload={},
            )
        )
    assert path.resolve().is_relative_to(tmp_path)
    original = path.read_bytes()
    monkeypatch.setattr(app, "create_reading_reports", Mock(side_effect=RuntimeError("offline")))
    response = app.start_reading_reports_task(
        user_id="alice",
        push_id=pid,
        paper_numbers=[1],
        write_feishu=False,
    )
    task = app._READING_TASKS[response["task"]["task_id"]]
    task["thread"].join(timeout=5)
    assert not task["thread"].is_alive()
    assert path.read_bytes() == original


def test_shared_report_folder_keeps_per_user_files_and_prior_notes(app, monkeypatch):
    monkeypatch.setenv("PAPERFLOW_DAILY_NOTE_EXPORT", "false")
    paper = {**_paper("Same paper"), "arxiv_id": "2605.12345"}

    def save(user, content):
        return Path(
            app.reading_agent._save_reading_report_markdown(
                user_id=user,
                paper=paper,
                report_content=content,
                report_payload={},
            )
        )

    first = save("alice", "Notes from Alice")
    other = save("bob", "Notes from Bob")
    assert first != other
    assert "Notes from Alice" in first.read_text()
    assert save("alice", "New version") == first
    assert any("Notes from Alice" in f.read_text() for f in first.parent.rglob("*.bak"))
    assert "Notes from Bob" in other.read_text()


def test_same_second_pushes_are_isolated(app, monkeypatch):
    class Frozen(datetime):
        @classmethod
        def now(cls, tz=None):
            return cls(2026, 5, 4, 10, 20, 30, tzinfo=tz)

    monkeypatch.setattr(app.daily_agent, "datetime", Frozen)
    a = _push(app, monkeypatch, "alice")
    b = _push(app, monkeypatch, "bob")
    assert [p["title"] for p in b["push"]["papers"]] == ["Paper for bob"]
    assert a["result"]["push_id"] != b["result"]["push_id"]


def test_foreign_push_cannot_be_read_or_rated(app, monkeypatch):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    with pytest.raises(ValueError, match="Push not found"):
        app.submit_gui_feedback(user_id="bob", push_id=pid, selected_numbers=[1], skipped_numbers=[])
    with pytest.raises(ValueError, match="Push not found"):
        app.start_reading_reports_task(user_id="bob", push_id=pid, paper_numbers=[1])
    assert app.db_ops.get_profile("bob") == _profile("bob")


def test_ambiguous_legacy_push_needs_a_user(app):
    for user in ("alice", "bob"):
        paper_id = app.db_ops.add_paper(_paper(user))
        app.db_ops.log_behavior(user, "legacy", paper_id, "pushed", "push")
    assert app.db_ops.get_push_papers("legacy") is None
    assert [p["title"] for p in app.db_ops.get_push_papers("legacy", user_id="alice")["papers"]] == ["alice"]


def test_recent_positive_selection_keeps_topic_and_keyword(app):
    updated = app.daily_agent.profile_updater.update_profile_with_feedback(
        _profile("alice"),
        [_paper("Retrieval")],
        [],
        current_time=datetime(2026, 5, 4),
    )
    assert updated["topic_weights"]["retrieval"] >= 0.5
    assert "retrieval" in updated["must_read"]["keywords"]


def test_replaying_feedback_does_not_train_twice(app, monkeypatch):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    request = dict(user_id="alice", push_id=pid, selected_numbers=[1], skipped_numbers=[])
    app.submit_gui_feedback(**request)
    before = app.db_ops.get_profile("alice")
    result = app.submit_gui_feedback(**request)
    assert result["newly_selected_numbers"] == []
    assert app.db_ops.get_profile("alice")["author_heat"] == before["author_heat"]


def test_feedback_reads_requested_position_when_ids_are_reordered(app, monkeypatch):
    def resolve(**kw):
        return app.reading_agent.resolve_selected_papers(kw["paper_ids"], kw["papers"])

    monkeypatch.setattr(app.reading_agent, "create_reading_report", resolve)
    papers = [{"id": 2, "title": "First"}, {"id": 1, "title": "Second"}]
    docs = app.feedback_agent.create_reading_reports_for_selection(
        "alice",
        {1},
        papers,
        None,
        False,
        True,
    )
    assert docs == [papers[0]]


@pytest.mark.skipif(not hasattr(time, "tzset"), reason="Needs POSIX TZ support")
def test_immediate_feedback_in_taipei_gets_timely_weight(app, monkeypatch):
    try:
        with monkeypatch.context() as scope:
            scope.setenv("TZ", "Asia/Taipei")
            time.tzset()
            pid = _push(app, scope)["result"]["push_id"]
            strength, seconds = app.feedback_agent.estimate_feedback_strength_multiplier(pid, datetime.now())
    finally:
        time.tzset()
    assert 0 <= seconds < 30
    assert strength == 1.15


@pytest.mark.parametrize(("day", "weight"), [(0, 0.5), (6, 0.5), (7, 0.42), (15, 0.30)])
def test_inactivity_starts_at_observation_and_only_charges_each_stage_once(app, day, weight):
    profile = _profile("alice")
    profile["created_at"] = "2026-05-01T10:00:00"
    now = datetime(2026, 5, 1 + day, 10)
    for _ in range(2):
        profile = app.daily_agent.profile_updater.update_profile_with_feedback(
            profile,
            [],
            [],
            current_time=now,
            apply_anchor_drift=False,
        )
    assert profile["core_directions"]["retrieval"] == weight


def test_manually_added_keyword_survives_inactivity(app):
    profile = _profile("alice")
    profile["created_at"] = "2026-05-01T10:00:00"
    assert app.must_read_agent.add_must_read(profile, "keyword", "Graph Algorithms 2026")["success"]
    result = app.daily_agent.profile_updater.update_profile_with_feedback(
        profile,
        [],
        [],
        current_time=datetime(2026, 6, 1),
        apply_anchor_drift=False,
    )
    assert "Graph Algorithms 2026" in result["must_read"]["keywords"]


def test_skips_and_later_are_idempotent_and_corrections_are_learned(app, monkeypatch):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    request = dict(user_id="alice", push_id=pid, selected_numbers=[], skipped_numbers=[1])
    app.submit_gui_feedback(**request)
    before = app.db_ops.get_profile("alice")
    app.submit_gui_feedback(**request)
    assert app.db_ops.get_profile("alice") == before
    app.submit_gui_feedback(**dict(request, skipped_numbers=[], later_numbers=[1]))
    assert app.db_ops.get_profile("alice") == before
    app.submit_gui_feedback(**dict(request, skipped_numbers=[], selected_numbers=[1]))
    assert len(app.db_ops.get_profile("alice")["reading_history"]) == 1


def test_daily_uses_packaged_scoring_weights(app):
    with (app.PROJECT_ROOT / "config" / "scoring_weights.yaml").open(encoding="utf-8") as f:
        expected = yaml.safe_load(f)
    actual = app.daily_agent.load_scoring_weights()
    assert actual["threshold_high_relevant"] == expected["threshold_high_relevant"]


@pytest.mark.parametrize("empty", [False, True])
def test_same_settings_hit_cache_after_sqlite_round_trip(app, monkeypatch, empty):
    day = datetime.now(timezone.utc).date().isoformat()
    _push(app, monkeypatch, empty=empty)
    saved = app._push_payload(app.db_ops.get_push_for_date("alice", day))
    sources = app._configured_daily_sources(arxiv_categories=["cs.AI"], conferences=[], journals=[])
    assert saved
    assert app._daily_cache_matches_settings(
        saved,
        days=1,
        limit_per_source=30,
        target_date=day,
        sources=sources,
    ), saved["metadata"]


def test_no_success_when_push_log_write_fails(app, monkeypatch):
    monkeypatch.setattr(app.db_ops, "log_behavior", Mock(side_effect=OSError("disk full")))
    try:
        response = _push(app, monkeypatch)
    except OSError:
        return
    assert not response["result"]["success"]


def test_arxiv_topic_search_respects_source_budget(app, monkeypatch):
    daily = app.daily_agent

    def batch(name, count):
        return [_paper(f"{name} {i}") for i in range(count)]

    monkeypatch.setattr(daily, "arxiv_fetch_by_date", lambda **kw: batch(kw["categories"][0], kw["limit"]))
    monkeypatch.setattr(
        daily.arxiv_fetcher, "fetch_topic_by_date", lambda terms, lo, hi, n: batch(terms[0], n)
    )
    monkeypatch.setattr(daily, "prepare_paper_features", lambda papers: papers)
    monkeypatch.setattr(daily.time, "sleep", lambda _: None)
    papers = daily.fetch_and_process_papers(
        days=1,
        target_date="2026-05-04",
        arxiv_categories=["cs.AI", "cs.CV"],
        journals=[],
        conferences=[],
        arxiv_queries=[["retrieval"], ["graphs"]],
        limit_per_source=10,
    )
    assert 0 < len(papers) <= 10


def test_cold_start_respects_canonical_dimension(app, monkeypatch):
    monkeypatch.setenv("EMBEDDING_DIMENSIONS", "256")
    monkeypatch.setenv("PAPERFLOW_EMBED_DIMENSIONS", "1024")
    vector = app.coldstart_agent.generate_interest_vector({"retrieval": 0.5})
    assert len(vector) == 1024


def test_daily_and_provider_factory_agree_on_ollama(app, monkeypatch, tmp_path):
    from paperflow.providers import build_embedding_provider

    monkeypatch.setenv("PAPERFLOW_EMBED_PROVIDER", "ollama")
    monkeypatch.setenv("PAPERFLOW_EMBED_MODEL", "nomic-embed-text")
    service = app.daily_agent.embedding_service_module.EmbeddingService(cache_dir=tmp_path / "cache")
    assert service.provider == build_embedding_provider().name == "ollama"


def test_live_embedding_settings_and_ollama_output(app, tmp_path, monkeypatch):
    embedding = app.daily_agent.embedding_service_module
    monkeypatch.setattr(embedding, "DEFAULT_CACHE_DIR", tmp_path / "vectors")
    assert embedding.get_embedding_service().provider == "hash"
    monkeypatch.setenv("PAPERFLOW_EMBED_PROVIDER", "ollama")
    monkeypatch.setenv("PAPERFLOW_EMBED_DIMENSIONS", "2")
    monkeypatch.setenv("OLLAMA_BASE_URL", "http://localhost:11434")
    response = Mock()
    response.json.return_value = {"embedding": [0.0, 1.0]}
    post = Mock(return_value=response)
    monkeypatch.setattr("requests.post", post)
    papers = app.daily_agent.prepare_paper_features([{"title": "Paper on retrieval"}])
    assert papers[0]["embedding_model"] == "ollama:nomic-embed-text:2"
    assert papers[0]["embedding"] == [0.0, 1.0]
    assert post.call_args.args[0] == "http://localhost:11434/api/embeddings"
    assert app.coldstart_agent.generate_interest_vector({"retrieval": 1}) == [0.0, 1.0]


def test_different_embedding_models_are_not_compared(app):
    profile = {"interest_vector": [1.0, 0.0], "interest_vector_model": "ollama:x:2"}
    paper = {"embedding": [1.0, 0.0], "embedding_model": "ollama:y:2"}
    assert app.daily_agent.compute_relevance_signal(paper, profile) == 0
    assert app.daily_agent.calculate_paper_score(paper, profile) == 0


def test_daily_cache_reused_for_historical_date_and_invalidated_by_feedback(app, monkeypatch):
    day = "2024-04-27"
    monkeypatch.setenv("PAPERFLOW_ENABLE_SEMANTIC_SCHOLAR", "false")
    monkeypatch.setenv("PAPERFLOW_CANDIDATE_LIMIT", "90")
    daily = app.daily_agent
    fetch = Mock(return_value=[_paper("Paper on Retrieval")])
    monkeypatch.setattr(daily, "fetch_and_process_papers", fetch)
    request = dict(
        user_id="alice",
        target_date=day,
        days=3,
        limit_per_source=30,
        arxiv_categories=["cs.AI"],
        journals=[],
        conferences=[],
    )
    pid = app.run_daily_push(**request)["result"]["push_id"]
    assert app.start_daily_push_task(**request)["cached"]
    assert fetch.call_count == 1
    app.submit_gui_feedback(user_id="alice", push_id=pid, selected_numbers=[1], skipped_numbers=[])
    changed = app.start_daily_push_task(**request)
    assert not changed.get("cached")
    app._DAILY_TASKS[changed["task"]["task_id"]]["thread"].join(5)
    assert fetch.call_count == 2


def test_legacy_profile_is_migrated_once_when_embedding_model_changes(app, monkeypatch, tmp_path):
    monkeypatch.setattr(app.daily_agent.embedding_service_module, "DEFAULT_CACHE_DIR", tmp_path / "cache")
    monkeypatch.setenv("PAPERFLOW_EMBED_DIMENSIONS", "8")
    _push(app, monkeypatch)
    saved = app.db_ops.get_profile("alice")
    assert saved["interest_vector_model"] == "hash:hash:8"
    assert len(saved["interest_vector"]) == 8
    monkeypatch.setenv("PAPERFLOW_EMBED_DIMENSIONS", "16")
    _push(app, monkeypatch)
    migrated = app.db_ops.get_profile("alice")
    assert migrated["interest_vector_model"] == "hash:hash:16"
    assert len(migrated["interest_vector"]) == 16
    assert migrated["must_read"] == saved["must_read"]


def test_failed_second_push_record_rolls_back_entire_batch(app, monkeypatch):
    import sqlite3

    daily = app.daily_agent
    candidates = [_paper("retrieval A"), _paper("retrieval B")]
    monkeypatch.setattr(daily, "fetch_and_process_papers", lambda **kw: candidates)
    with app.db_ops.transaction() as conn:
        conn.execute("""
            CREATE TRIGGER reject_second BEFORE INSERT ON behavior_logs
            WHEN NEW.action = 'pushed' AND (SELECT count(*) FROM behavior_logs WHERE action = 'pushed') = 1
            BEGIN SELECT RAISE(ABORT, 'second insert failed'); END
        """)
    with pytest.raises(sqlite3.IntegrityError, match="second insert failed"):
        app.run_daily_push("alice")
    assert app.db_ops.get_latest_push("alice") is None


def test_ollama_batch_fallback_does_not_mix_cached_and_fallback_vectors(app, monkeypatch, tmp_path):
    module = app.daily_agent.embedding_service_module
    service = module.EmbeddingService(provider="ollama", dimensions=8, cache_dir=tmp_path)
    cached = Mock()
    cached.json.return_value = {"embedding": [0.125] * 8}
    monkeypatch.setattr("requests.post", Mock(side_effect=[cached, RuntimeError("offline")]))
    assert service.embed_text("first") == [0.125] * 8
    actual = service.embed_batch(["first", "second"])
    fallback = module.EmbeddingService(provider="hash", dimensions=8, cache_dir=tmp_path)
    assert service.descriptor == fallback.descriptor
    assert actual == fallback.embed_batch(["first", "second"])


def test_background_reading_resolves_progress_id_to_finished_report(app, monkeypatch):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    saved = app.db_ops.get_push_papers(pid, user_id="alice")["papers"][0]
    reading = app.reading_agent
    monkeypatch.setenv("PAPERFLOW_DAILY_NOTE_EXPORT", "false")
    monkeypatch.setattr(reading, "enrich_paper_for_reading_report", lambda p: (p, None, None))
    monkeypatch.setattr(reading, "_synthesize_report_with_llm", lambda *a, **kw: None)
    result = app.start_reading_reports_task(
        user_id="alice",
        push_id=pid,
        paper_numbers=[1],
        write_feishu=False,
    )
    task_id = result["task"]["task_id"]
    progress_id = result["task"]["progress_ids"][0]
    app._READING_TASKS[task_id]["thread"].join(timeout=10)
    task = app.get_reading_reports_task(task_id)["task"]
    assert task["status"] == "completed", task.get("errors")
    finished = app.get_report_content(progress_id)["report"]
    assert finished["paper_id"] == saved["id"]
    assert finished["report_id"] == task["created_docs"][0]["report_id"]
    assert finished["report_id"] != progress_id
    assert app.list_reports(user_id="alice")["count"] == 1


def test_changed_decision_removes_superseded_choice_from_recent_history(app, monkeypatch):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    request = dict(user_id="alice", push_id=pid)
    app.submit_gui_feedback(**request, selected_numbers=[1], skipped_numbers=[])
    app.submit_gui_feedback(**request, selected_numbers=[], skipped_numbers=[1])
    assert not app.db_ops.get_recent_selected_papers("alice")
    assert not app.db_ops.get_latest_selected_papers("alice")


def test_concurrent_feedback_retries_learn_once(app, monkeypatch):
    from concurrent.futures import ThreadPoolExecutor

    pid = _push(app, monkeypatch)["result"]["push_id"]

    def submit(_):
        return app.submit_gui_feedback(user_id="alice", push_id=pid, selected_numbers=[1], skipped_numbers=[])

    with ThreadPoolExecutor(max_workers=3) as pool:
        replies = list(pool.map(submit, range(3)))
    assert sum(len(r["newly_selected_numbers"]) for r in replies) == 1
    assert len(app.db_ops.get_profile("alice")["reading_history"]) == 1


def test_settings_and_role_resolution_follow_runtime_home(tmp_path):
    import subprocess

    script = """
from deployments.desktop.shared import agents
from paperflow import runtime
home = runtime.paperflow_home()
assert agents.ENV_PATH == home / '.env'
assert agents.coldstart_agent.ROLE_META_PATH == home / 'data' / 'roles.json'
agents.save_settings({'PAPERFLOW_CANDIDATE_LIMIT': '57', 'PAPERFLOW_EXPAND_TOPICS': 'true'})
assert agents._candidate_limit(10) == 57
agents.role_manager.save_roles_meta({'roles': {'test': {'user_id': 'alice', 'feishu_chat_id': 'demo'}}})
assert agents.daily_agent.resolve_chat_id_for_user('alice') == 'demo'
import importlib
scheduler = importlib.import_module('deployments.feishu.webhook-server.scripts.scheduler')
assert scheduler.load_roles_meta()['roles']['test']['user_id'] == 'alice'
"""
    env = {**os.environ, "PAPERFLOW_HOME": str(tmp_path), "PYTHON_DOTENV_DISABLED": "1"}
    for key in ("PAPERFLOW_DATA_DIR", "PAPERFLOW_ROLES_PATH"):
        env.pop(key, None)
    subprocess.run([sys.executable, "-c", script], env=env, check=True)


def test_transient_embedding_outage_does_not_pin_hash_for_future_runs(app, monkeypatch):
    monkeypatch.setenv("PAPERFLOW_EMBED_PROVIDER", "ollama")
    monkeypatch.setenv("PAPERFLOW_EMBED_DIMENSIONS", "2")
    response = Mock()
    response.json.return_value = {"embedding": [1.0, 0.0]}
    monkeypatch.setattr("requests.post", Mock(side_effect=[RuntimeError("offline"), response]))
    daily = app.daily_agent
    first = daily.prepare_paper_features([{"title": "Offline"}])
    second = daily.prepare_paper_features([{"title": "Online"}])
    assert first[0]["embedding_model"] == "hash:hash:2"
    assert second[0]["embedding_model"] == "ollama:nomic-embed-text:2"
    assert second[0]["embedding"] == [1.0, 0.0]


def test_feedback_api_stays_local_without_an_explicit_send_flag(app, monkeypatch):
    pid = _push(app, monkeypatch)["result"]["push_id"]
    send = Mock()
    reports = Mock(return_value=[])
    monkeypatch.setattr(app.feedback_agent, "send_text", send)
    monkeypatch.setattr(app.reading_agent, "create_reading_report", reports)
    app.feedback_agent.process_feedback(
        "alice",
        pid,
        "1",
        app.db_ops.get_latest_push("alice")["papers"],
        feishu_user_id="test_only",
    )
    send.assert_not_called()
    reports.assert_not_called()


def test_no_previous_push_cannot_create_fabricated_feedback(app):
    import importlib

    coordinator = importlib.import_module("agents.master-coordinator.main").MasterCoordinator(
        user_id="alice", send_to_feishu=False
    )
    result = coordinator.handle_feedback("1")
    assert result["status"] == "error"
    assert app.db_ops.get_profile("alice") == _profile("alice")


def test_direct_background_task_progress_dedup_and_regeneration(app, monkeypatch, tmp_path):
    from threading import Event
    from deployments.desktop import server

    agent = app.reading_agent
    monkeypatch.setattr(app, "_READING_TASKS", {})
    monkeypatch.setenv("PAPERFLOW_DAILY_NOTE_EXPORT", "false")
    monkeypatch.setattr(agent, "_enrich_paper_for_reading_report_compat", lambda p, **kw: (p, None, None))
    monkeypatch.setattr(agent, "build_heuristic_report_payload", lambda *a, **kw: {
        "generation_provider": "heuristic", "generation_model": "PaperFlow template",
        "one_sentence_summary": "extract", "recommendation_label": "按需阅读",
    })
    entered, release = Event(), Event()
    def delayed(*args, **kw):
        entered.set()
        assert release.wait(5)
        return None
    monkeypatch.setattr(agent, "_synthesize_report_with_llm", delayed)
    pdf = tmp_path / "input.pdf"
    pdf.write_bytes(b"%PDF")
    body = {"user_id": "alice", "pdf_path": str(pdf), "background": True, "write_feishu": False}
    def finish(task):
        task_id = task["task_id"]
        app._READING_TASKS[task_id]["thread"].join(timeout=10)
        return app.get_reading_reports_task(task_id)["task"]

    start = server.POST_ROUTES["/api/read/pdf"]({}, body)["task"]
    try:
        assert entered.wait(5)
        current = app.get_reading_reports_task("", "alice")["task"]
        assert current["progress_phase"] == "generating"
        assert app.get_reading_reports_task(start["task_id"], "bob")["task"] is None
        assert server.POST_ROUTES["/api/read/pdf"]({}, body)["task"]["task_id"] == start["task_id"]
    finally:
        release.set()
    result = finish(start)
    assert result["template_count"] == 1
    rid = result["completed_docs"][0]["report_id"]
    report = app.get_report_content(rid)["report"]
    assert report["generation_status"] == "template"
    assert app.list_reports("alice")["reports"][0]["generation_status"] == "template"
    assert not agent._is_report_record_current({"metadata":report["metadata"]})
    path = Path(report["report_path"])
    before = path.read_bytes()
    regen = server.POST_ROUTES["/api/read/regenerate"]
    with pytest.raises(ValueError):
        regen({}, {"user_id":"bob", "report_id":rid})
    request = {"user_id":"alice", "report_id":rid, "write_feishu":False}
    monkeypatch.setattr(agent, "_lookup_existing_pdf_report", _offline)
    monkeypatch.setattr(agent, "get_existing_reading_reports_for_papers", _offline)
    failed = finish(regen({}, request)["task"])
    assert failed["status"] == "failed" and path.read_bytes() == before
    monkeypatch.setattr(agent, "_synthesize_report_with_llm", lambda *a, **kw: {
        "generation_provider":"openai-compatible", "generation_model":"gpt-4o",
        "one_sentence_summary":"new summary", "used_fallback_model":True,
    })
    regenerated = finish(regen({}, request)["task"])
    assert regenerated["fallback_count"] == 1
    assert regenerated["completed_docs"][0]["report_id"] == rid
    assert app.get_report_content(rid)["report"]["generation_status"] == "fallback"
    assert len(app.list_reports("alice")["reports"]) == 1
    assert next((path.parent / ".paperflow-backups").glob("*.bak")).read_bytes() == before
