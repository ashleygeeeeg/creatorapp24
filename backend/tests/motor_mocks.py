"""Helpers for mocking Motor collections in unit tests."""

from typing import Any, Optional
from unittest.mock import AsyncMock, MagicMock


def make_collection(
    *,
    find_one: Any = None,
    count: int = 0,
    items: Optional[list] = None,
    aggregate: Optional[list] = None,
) -> MagicMock:
    """Return a Motor-like collection mock.

    Motor find()/aggregate() are synchronous and return cursors.
    Cursor.to_list() and collection write/read helpers are awaited.
    """
    col = MagicMock()
    col.find_one = AsyncMock(return_value=find_one)
    col.insert_one = AsyncMock()
    col.insert_many = AsyncMock()
    col.update_one = AsyncMock()
    col.delete_one = AsyncMock()
    col.count_documents = AsyncMock(return_value=count)

    cursor = MagicMock()
    cursor.sort.return_value = cursor
    cursor.to_list = AsyncMock(return_value=list(items or []))
    col.find.return_value = cursor

    agg = MagicMock()
    agg.to_list = AsyncMock(return_value=list(aggregate or []))
    col.aggregate.return_value = agg
    return col


def motorize(col: Any) -> Any:
    """Make an AsyncMock collection behave like Motor for find()/aggregate()."""
    if col is None or not isinstance(col, AsyncMock):
        return col

    wrapped = make_collection()
    for attr in (
        "find_one",
        "insert_one",
        "insert_many",
        "update_one",
        "delete_one",
        "count_documents",
    ):
        setattr(wrapped, attr, getattr(col, attr))

    cursor = MagicMock()
    cursor.sort.return_value = cursor
    to_list = col.find.return_value.sort.return_value.to_list
    side_effect = getattr(to_list, "side_effect", None)
    if side_effect:
        cursor.to_list = AsyncMock(side_effect=side_effect)
    else:
        value = getattr(to_list, "return_value", [])
        if isinstance(value, (AsyncMock, MagicMock)):
            value = []
        cursor.to_list = AsyncMock(return_value=value)
    wrapped.find.return_value = cursor

    agg = MagicMock()
    agg_ret = col.aggregate.return_value
    cursor_like = agg_ret
    nested = getattr(agg_ret, "return_value", None)
    if nested is not None and hasattr(nested, "to_list"):
        nested_value = getattr(nested.to_list, "return_value", None)
        if isinstance(nested_value, list):
            cursor_like = nested
    to_list = getattr(cursor_like, "to_list", None)
    agg_side_effect = getattr(to_list, "side_effect", None)
    if agg_side_effect:
        agg.to_list = AsyncMock(side_effect=agg_side_effect)
    else:
        agg_value = getattr(to_list, "return_value", [])
        if isinstance(agg_value, (AsyncMock, MagicMock)):
            agg_value = []
        agg.to_list = AsyncMock(return_value=agg_value)
    wrapped.aggregate.return_value = agg
    return wrapped


def make_llm_chat(response: str = "ok", error: Optional[Exception] = None) -> MagicMock:
    chat = MagicMock()
    chat.messages = []
    chat.with_model.return_value = chat
    if error is not None:
        chat.send_message = AsyncMock(side_effect=error)
    else:
        chat.send_message = AsyncMock(return_value=response)
    return chat
