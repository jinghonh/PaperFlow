"""Chat Completions request policy shared by chat, streaming and report generation."""

from __future__ import annotations

import os
import re
from typing import Any
from urllib.parse import urlsplit

# Custom gateways may alias these models or implement an older request schema.
# Pick a sensible first request, then adapt only to explicit parameter rejections.
_REASONING_MODEL = re.compile(r"^(?:gpt-[56]|o[134])(?:[.-]|$)", re.I)
_PARAMETER = re.compile(r"\b(max_tokens|max_completion_tokens|temperature|reasoning_effort|response_format)\b")
_REJECTED = re.compile(
    r"unsupported|not supported|does not support|unknown parameter|unrecognized|invalid parameter|"
    r"extra inputs are not permitted|unexpected keyword|only the default", re.I
)


def rejected_parameter(exc: Exception) -> str | None:
    """Identify compatibility errors without retrying network, permission or quota failures."""
    if getattr(exc, "status_code", None) not in (None, 400, 422):
        return None
    code = getattr(exc, "code", None)
    if code not in ("unsupported_parameter", "unsupported_value", "unknown_parameter") and not _REJECTED.search(str(exc)):
        return None
    param = getattr(exc, "param", None)
    if param:
        return param if isinstance(param, str) and _PARAMETER.fullmatch(param) else None
    match = _PARAMETER.search(str(exc))
    if match:
        return match.group(1)
    # Some gateways report only the rejected JSON mode, without naming the field.
    return "response_format" if "json_object" in str(exc).lower() else None


def _efforts(client: Any, modern: bool, stream: bool) -> list[str]:
    configured = os.getenv("OPENAI_REASONING_EFFORT", "").strip().lower()
    if configured in {"0", "false", "off", "none", "default"}:
        return []
    if modern:
        # Let the provider choose its default instead of forcing the legacy "max".
        return [configured] if configured and configured != "max" else []
    if not configured and (stream or urlsplit(str(getattr(client, "base_url", ""))).hostname == "api.openai.com"):
        return []
    # Preserve the existing effort preference for compatible gateways.
    return list(dict.fromkeys([configured or "max", "max", "high"]))


def create_chat_completion(
    client: Any,
    *,
    model: str,
    messages: list[dict[str, str]],
    max_tokens: int,
    temperature: float,
    stream: bool = False,
    json_object: bool = False,
) -> Any:
    modern = bool(_REASONING_MODEL.match(model.rsplit("/", 1)[-1]))
    params: dict[str, Any] = {"model": model, "messages": messages}
    token_key = "max_completion_tokens" if modern else "max_tokens"
    params[token_key] = max_tokens
    if not modern:
        params["temperature"] = temperature
    if stream:
        params["stream"] = True
    if json_object:
        params["response_format"] = {"type": "json_object"}
    efforts = iter(_efforts(client, modern, stream))
    effort = next(efforts, None)
    if effort:
        params["reasoning_effort"] = effort

    # Each retry consumes a candidate, removes a field or switches token keys
    # once. Never restart a stream after returning it to the caller.
    switched = False
    while True:
        try:
            return client.chat.completions.create(**params)
        except Exception as exc:
            param = rejected_parameter(exc)
            if param not in params:
                raise
            if param == token_key and not switched:
                switched = True
                del params[token_key]
                token_key = "max_tokens" if token_key == "max_completion_tokens" else "max_completion_tokens"
                params[token_key] = max_tokens
            elif param == "temperature":
                del params[param]
            elif param == "reasoning_effort":
                effort = next(efforts, None)
                if effort:
                    params[param] = effort
                else:
                    del params[param]
            elif param == "response_format":
                del params[param]
            else:
                raise
