"""Minimal LlmChat client used by backend/server.py.

Uses an OpenAI-compatible HTTP API when a real key is present.
Falls back to a local mock reply so the app can run without paid keys.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Any

import httpx

PLACEHOLDER_KEYS = {
    "",
    "your-emergent-llm-api-key-here",
    "your-openai-api-key",
    "test-llm-key",
}


@dataclass
class UserMessage:
    text: str


def _is_placeholder(api_key: str) -> bool:
    return (api_key or "").strip() in PLACEHOLDER_KEYS


class LlmChat:
    def __init__(self, api_key: str, session_id: str, system_message: str) -> None:
        self.api_key = api_key
        self.session_id = session_id
        self.system_message = system_message
        self.messages: list[dict[str, str]] = []
        self._provider = "openai"
        self._model = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")

    def with_model(self, provider: str, model: str) -> "LlmChat":
        self._provider = provider
        self._model = model
        return self

    async def send_message(self, message: UserMessage) -> str:
        if _is_placeholder(self.api_key) or os.environ.get("MOCK_LLM", "").lower() in {
            "1",
            "true",
            "yes",
        }:
            reply = (
                "Partner in Crime (local mock): I can help you plan this app. "
                "Add EMERGENT_LLM_KEY or OPENAI_API_KEY to use a live model. "
                f"You said: {message.text}"
            )
            self.messages.append({"role": "user", "content": message.text})
            self.messages.append({"role": "assistant", "content": reply})
            return reply

        payload_messages: list[dict[str, str]] = [
            {"role": "system", "content": self.system_message}
        ]
        payload_messages.extend(
            item
            for item in self.messages
            if item.get("role") in {"user", "assistant"} and item.get("content")
        )
        payload_messages.append({"role": "user", "content": message.text})

        base_url = os.environ.get(
            "OPENAI_BASE_URL", "https://api.openai.com/v1"
        ).rstrip("/")
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                f"{base_url}/chat/completions",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json",
                },
                json={"model": self._model, "messages": payload_messages},
            )
            response.raise_for_status()
            data: dict[str, Any] = response.json()

        reply = data.get("choices", [{}])[0].get("message", {}).get("content") or ""
        self.messages.append({"role": "user", "content": message.text})
        self.messages.append({"role": "assistant", "content": reply})
        return reply
