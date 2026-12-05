"""Apply owner decisions to factory markdown entries (in-place field upserts)."""

from __future__ import annotations

import re
from datetime import date
from pathlib import Path
from typing import Any

from parse import repo_root

ACTIONS = frozenset({"approve", "complete", "defer", "reject"})

FIELD_LINE_RE = re.compile(
    r"^(?P<prefix>-\s*)(?:`(?P<bt>[^`]+):`|\*\*(?P<bold>[^*]+):\*\*)\s*(?P<value>.*)$",
    re.MULTILINE,
)
H1_RE = re.compile(r"^#\s+(.+)$", re.MULTILINE)
H3_RE = re.compile(r"^###\s+(.+?)\s*$", re.MULTILINE)


def _safe_docs_path(rel: str, root: Path | None = None) -> Path | None:
    root = root or repo_root()
    if not rel or ".." in Path(rel).parts:
        return None
    target = (root / rel).resolve()
    allowed = [(root / name).resolve() for name in ("docs", "specs")]
    if not any(str(target).startswith(str(base) + "/") for base in allowed):
        return None
    if not target.is_file():
        return None
    return target


def _one_line(note: str) -> str:
    return " ".join(note.strip().split())


def _fields_for_action(action: str, kind: str, note: str) -> dict[str, str]:
    fields: dict[str, str] = {"OwnerDecisionNeeded": "no"}
    clean = _one_line(note)
    today = date.today().isoformat()

    if action == "approve":
        fields["Status"] = {"idea": "approved", "spec": "ready"}.get(kind, "prioritized")
    elif action == "complete":
        fields["Status"] = "completed"
    elif action == "defer":
        fields["Status"] = "deferred"
        fields["Decision"] = "deferred"
        if clean:
            fields["Reason"] = clean
    elif action == "reject":
        fields["Status"] = "rejected"
        fields["Decision"] = "rejected"
        if clean:
            fields["Reason"] = clean
    else:
        raise ValueError(f"Unknown action: {action}")

    if clean:
        fields["OwnerNote"] = f"{today} — {clean}"
    return fields


def _upsert_fields_in_text(text: str, updates: dict[str, str]) -> str:
    """Update existing backtick or bold field lines; append missing as backtick."""
    remaining = dict(updates)
    lines = text.splitlines(keepends=True)
    out: list[str] = []
    seen: set[str] = set()

    for line in lines:
        match = FIELD_LINE_RE.match(line.rstrip("\n"))
        if match:
            key = (match.group("bt") or match.group("bold") or "").strip()
            if key in remaining:
                prefix = match.group("prefix")
                value = remaining.pop(key)
                if match.group("bt") is not None:
                    out.append(f"{prefix}`{key}:` {value}\n")
                else:
                    out.append(f"{prefix}**{key}:** {value}\n")
                seen.add(key)
                continue
        out.append(line)

    if remaining:
        insert_at = len(out)
        # Prefer inserting after the last field line already present
        for i in range(len(out) - 1, -1, -1):
            if FIELD_LINE_RE.match(out[i].rstrip("\n")):
                insert_at = i + 1
                break
        else:
            # After first heading line if present
            for i, line in enumerate(out):
                if line.startswith("#"):
                    insert_at = i + 1
                    break

        block = [f"- `{key}:` {value}\n" for key, value in remaining.items()]
        # Ensure a blank line before appended fields when inserting mid-file
        if insert_at > 0 and out[insert_at - 1].strip() and not out[insert_at - 1].startswith("-"):
            block = ["\n"] + block
        out[insert_at:insert_at] = block

    return "".join(out)


def _section_span(text: str, title: str) -> tuple[int, int] | None:
    matches = list(H3_RE.finditer(text))
    for i, match in enumerate(matches):
        if match.group(1).strip() == title:
            start = match.start()
            end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
            return start, end
    return None


def apply_decision(
    *,
    path: str,
    title: str,
    action: str,
    note: str = "",
    kind: str = "",
    root: Path | None = None,
) -> dict[str, Any]:
    """Apply approve/complete/defer/reject to a markdown entry. Returns result dict."""
    action = action.strip().lower()
    if action not in ACTIONS:
        return {"ok": False, "error": f"Invalid action: {action}"}

    note = note or ""
    if action in {"defer", "reject"} and not note.strip():
        return {"ok": False, "error": "Note is required for defer and reject"}

    target = _safe_docs_path(path, root)
    if target is None:
        return {"ok": False, "error": "Path must be an existing file under docs/ or specs/"}

    text = target.read_text(encoding="utf-8")
    updates = _fields_for_action(action, kind, note)

    # Idea cards: whole file is one entry (match H1 when present)
    normalized = path.replace("\\", "/")
    if kind in {"idea", "spec"} or "/ideas/" in normalized or normalized.startswith("specs/"):
        h1 = H1_RE.search(text)
        if h1 and h1.group(1).strip() != title:
            return {"ok": False, "error": f"Title mismatch: expected {title!r}"}
        new_text = _upsert_fields_in_text(text, updates)
    else:
        span = _section_span(text, title)
        if span is None:
            return {"ok": False, "error": f"Section not found: {title!r}"}
        start, end = span
        section = text[start:end]
        new_section = _upsert_fields_in_text(section, updates)
        new_text = text[:start] + new_section + text[end:]

    if new_text == text:
        return {"ok": False, "error": "No changes applied"}

    target.write_text(new_text, encoding="utf-8")
    return {
        "ok": True,
        "path": path,
        "title": title,
        "action": action,
        "fields": updates,
    }
