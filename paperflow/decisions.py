"""Small, bounded judgments shared by the desktop, CLI and Feishu workflows."""

from __future__ import annotations

from paperflow.providers.decision import Question, build_decision_provider


def _topics(weights):
    if not isinstance(weights, dict):
        return []
    return [
        str(k)[:80]
        for k in sorted(
            weights, key=lambda k: weights[k] if isinstance(weights[k], (float, int)) else 0, reverse=True
        )[:8]
    ]


def _interests(profile):
    return {"core": _topics(profile.get("core_directions")), "topics": _topics(profile.get("topic_weights"))}


def _paper(paper):
    return {"title": str(paper.get("title") or "")[:240], "abstract": str(paper.get("abstract") or "")[:900]}


def route(question):
    provider = build_decision_provider("route")
    if not provider:
        return None
    answer = provider.decide(
        {"question": question[:3000]},
        {
            "route": Question(
                "Which source is needed to answer this question?",
                {
                    "direct": "General knowledge independent of this user's own library, including general comparisons",
                    "wiki": "The user's papers, notes, recommendations, or research profile",
                    "recent": "Recent personal reading history or recent recommended papers",
                },
            )
        },
    ).get("route")
    return answer.value if answer else None


def rerank_nodes(question, nodes):
    provider = build_decision_provider("retrieval")
    if not provider or len(nodes) < 2:
        return nodes
    candidates = nodes[:10]
    excerpts = {
        f"d{i}": str(node.get("title") or "")[:100] + " " + str(node.get("body") or "")[:300]
        for i, node in enumerate(candidates)
    }
    answers = provider.decide(
        {"question": question[:1000], "documents": excerpts},
        {
            key: Question(f"Does document {key} contain direct evidence to answer the question?")
            for key in excerpts
        },
    )
    # Keep uncertain documents in their original slots.
    slots = [i for i, key in enumerate(excerpts) if key in answers]
    result = list(nodes)
    for dst, src in zip(
        slots, sorted(slots, key=lambda i: answers[f"d{i}"].value, reverse=True), strict=True
    ):
        result[dst] = candidates[src]
    return result


def profile_intent(text):
    provider = build_decision_provider("intent")
    if not provider:
        return None
    answer = provider.decide(
        {"message": text[:2000]},
        {
            "intent": Question(
                "Is the user changing a lasting research preference? Pay attention to negation.",
                {
                    "increase": "Wants more of a research topic",
                    "decrease": "Wants less of a research topic",
                    "temporary": "Temporary time or reading constraints, no change to interests",
                    "other": "Not a preference update or unclear",
                },
            )
        },
    ).get("intent")
    return answer.value if answer else None


def unsupported_topics(text, inferred):
    provider = build_decision_provider("profile")
    if not provider or not inferred:
        return set()
    topics = list(inferred)[:12]
    answers = provider.decide(
        {"description": text[:2400]},
        {
            f"t{i}": Question(
                f"Does the researcher express a positive research interest in {str(topic)[:100]}?"
            )
            for i, topic in enumerate(topics)
        },
    )
    return {topic for i, topic in enumerate(topics) if (a := answers.get(f"t{i}")) and a.value < 0.5}


def drift_multiplier(profile):
    """Adjust only the transient ranking bonus, never the stored profile or anchors."""
    provider = build_decision_provider("drift")
    drift = profile.get("drift_state") or {}
    if not provider or drift.get("status") != "shifting" or not drift.get("top_shift_topics"):
        return 1.0
    evidence = {
        "long": _topics(drift.get("long_term_topics")),
        "short": _topics(drift.get("short_term_topics")),
        "shift": list(drift["top_shift_topics"])[:3],
    }
    if not evidence["long"] or not evidence["short"]:
        return 1.0
    answer = provider.decide(
        evidence,
        {
            "trend": Question(
                "What best describes the evidence of a change in research focus?",
                {
                    "exploring": "Adjacent or isolated exploration",
                    "shift": "Coherent new focus",
                    "unclear": "Insufficient evidence",
                },
            )
        },
    ).get("trend")
    return {"exploring": 0.5, "shift": 1.25}.get(answer.value, 1.0) if answer else 1.0


READING = {
    "deep": "Read in depth for the user's research",
    "skim": "Scan for transferable ideas",
    "optional": "Low priority for this user's current work",
    "unclear": "Insufficient evidence",
}
LEVELS = ("Unrelated", "Only shared vocabulary", "Adjacent problem", "Useful method", "Direct research match")


def assess_papers(items, profile):
    provider = build_decision_provider("ranking", "reading")
    if not provider:
        return
    cfg = provider.config
    candidates = [item for item in items if item.category != "must_read"][: cfg.limit]
    for start in range(0, len(candidates), 4):
        batch = candidates[start : start + 4]
        papers = {f"p{i}": _paper(item.paper) for i, item in enumerate(batch)}
        questions = {}
        for key in papers:
            if cfg.active("ranking"):
                questions["fit_" + key] = Question(
                    f"How relevant is paper {key} to the research interests?", LEVELS
                )
            if cfg.active("reading"):
                questions["read_" + key] = Question(f"How should the researcher read paper {key}?", READING)
        answers = provider.decide({"interests": _interests(profile), "papers": papers}, questions)
        for i, item in enumerate(batch):
            fit = answers.get(f"fit_p{i}")
            read = answers.get(f"read_p{i}")
            if fit:
                # Keep the original score/category for display and feedback. Bound the rank adjustment.
                item.decision = {
                    "fit": fit.value,
                    "fit_confidence": fit.confidence,
                    "fit_reviewed": fit.corroborated,
                }
                item.rank_score = min(1.0, max(0.0, item.score + 0.05 * (fit.value - 2)))
            if read and read.value != "unclear":
                item.decision.update(
                    reading_probabilities=read.probabilities,
                    reading=read.value,
                    reading_confidence=read.confidence,
                    reading_reviewed=read.corroborated,
                )
            if item.decision:
                item.decision.update(provider=cfg.provider, model=cfg.model)
        if not answers:
            break  # Avoid a chain of timeout retries during an outage.


def report_checks(paper, profile, payload, parsed_pdf):
    provider = build_decision_provider("reading", "review")
    if not provider:
        return {}
    evidence = _paper(paper)
    questions = {}
    if provider.config.active("reading") and paper.get("category") != "must_read":
        evidence["interests"] = _interests(profile)
        questions["reading"] = Question("How should this researcher read the paper?", READING)
    if provider.config.active("review"):
        excerpt = str((parsed_pdf or {}).get("full_text") or "")[:2200]
        if evidence["abstract"] or excerpt:
            evidence["excerpt"] = excerpt
            evidence["claims"] = {
                key: str(payload.get(key) or "")[:500]
                for key in ("one_sentence_summary", "main_contributions", "key_results")
            }
            questions["support"] = Question(
                "Are the report claims supported by the supplied paper abstract and excerpt alone?"
            )
    answers = provider.decide(evidence, questions)
    return {k: a.value for k, a in answers.items() if a.value != "unclear"}


def notes_review(diff):
    provider = build_decision_provider("notes")
    if not provider or not diff:
        return None
    answer = provider.decide(
        {"markdown_diff": diff[:4000]},
        {"risk": Question("Does this diff suggest accidental loss of existing reading notes?")},
    ).get("risk")
    return answer.value if answer else None
