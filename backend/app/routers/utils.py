import json
from typing import Any


def parse_json_text(raw_value: str, fallback: Any):
    try:
        return json.loads(raw_value or "")
    except (ValueError, TypeError):
        return fallback


def parse_tags(raw_tags: str) -> list[str]:
    if not raw_tags:
        return []
    return [tag.strip() for tag in raw_tags.split(",") if tag.strip()]


def make_meta(page: int, limit: int, total_items: int) -> dict[str, int]:
    total_pages = max((total_items + limit - 1) // limit, 1)
    return {
        "currentPage": page,
        "totalPages": total_pages,
        "totalItems": total_items,
        "itemsPerPage": limit,
    }
