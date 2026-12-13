"""Parse product-factory markdown into dashboard items."""

from __future__ import annotations

import re
from pathlib import Path
from typing import Any

EVIDENCE_LABELS = (
    "VerifiedFact",
    "DirectObservation",
    "ResearchFinding",
    "Hypothesis",
    "Opinion",
    "OpenQuestion",
)

FIELD_RE = re.compile(
    r"^-\s*`(?P<key>[^`]+):`\s*(?P<value>.*)$",
    re.MULTILINE,
)
HEADING_RE = re.compile(
    r"^###\s+(?P<title>.+?)\s*$",
    re.MULTILINE,
)
BOLD_FIELD_RE = re.compile(
    r"^-\s*\*\*(?P<key>[^*]+):\*\*\s*(?P<value>.*)$",
    re.MULTILINE,
)

NEEDS_DECISION_STATUSES = {"reviewed"}
OPEN_STATUSES = {
    "proposed",
    "exploring",
    "experimenting",
    "prioritized",
    "planned",
    "running",
    "draft",
    "ready",
}
OPEN_RECOMMENDATIONS = {"explore", "experiment", "prioritize"}
COMPLETED_STATUSES = {
    "completed",
    "done",
    "approved",
    "handed-off",
}
PARKED_STATUSES = {
    "deferred",
    "rejected",
    "cancelled",
}
PARKED_RECOMMENDATIONS = {"defer", "reject"}
PARKED_DECISIONS = {"deferred", "rejected"}
# Logged product/UX decisions are finished outcomes, not "not now" backlog.
COMPLETED_KINDS = {"decision", "ux_decision"}
# Separate task boards, served at /<name>. The main dashboard does not include them.
BOARDS = {
    "homepage-plansza": "docs/product/backlog-homepage-plansza.md",
}


def repo_root() -> Path:
    return Path(__file__).resolve().parents[2]


def _norm(value: str) -> str:
    return value.strip().strip("|").split("|")[0].strip().lower()


def _first_field(fields: dict[str, str], *keys: str) -> str:
    for key in keys:
        if key in fields and fields[key].strip():
            return fields[key].strip()
    return ""


def _collect_evidence(text: str, fields: dict[str, str]) -> list[str]:
    found: list[str] = []
    labels_field = fields.get("LabelsUsed") or fields.get("EvidenceLabels") or ""
    for label in EVIDENCE_LABELS:
        if label in labels_field or re.search(rf"`{label}:`", text):
            if label not in found:
                found.append(label)
    return found


def _is_yes(value: str) -> bool:
    """`yes`, or `yes — reason` (owner comments often follow the flag)."""
    return bool(re.match(r"^(yes|y|true)\b", value.strip().lower()))


def _bucket_for(item: dict[str, Any]) -> str:
    status = _norm(item.get("status", ""))
    recommendation = _norm(item.get("recommendationState", ""))
    decision = _norm(item.get("decision", ""))
    owner_needed = _norm(item.get("ownerDecisionNeeded", ""))
    kind = item.get("kind", "")

    if _is_yes(owner_needed) or status in NEEDS_DECISION_STATUSES:
        return "needs_decision"
    if decision in PARKED_DECISIONS or status in PARKED_STATUSES:
        return "not_now"
    if recommendation in PARKED_RECOMMENDATIONS:
        return "not_now"
    if status in COMPLETED_STATUSES or kind in COMPLETED_KINDS:
        return "completed"
    if status in OPEN_STATUSES or recommendation in OPEN_RECOMMENDATIONS:
        return "open"
    if kind == "journey" and not status and not recommendation:
        return "open"
    if status or recommendation:
        return "open"
    return "open"


DONE_HINT_RE = re.compile(
    r"^(done\b|zrobione\b|gotowe\b)|\bis live\b|\bstub exists\b",
    re.IGNORECASE,
)


def _lint(item: dict[str, Any]) -> list[str]:
    """Flag contradictory fields so stale entries surface in the dashboard."""
    warnings: list[str] = []
    status = _norm(item.get("status", ""))
    owner_needed = _is_yes(_norm(item.get("ownerDecisionNeeded", "")))
    decision = _norm(item.get("decision", ""))
    next_action = (item.get("nextAction") or "").strip()

    if owner_needed and status in COMPLETED_STATUSES:
        warnings.append(f"Status '{status}' but OwnerDecisionNeeded: yes")
    if owner_needed and (status in PARKED_STATUSES or decision in PARKED_DECISIONS):
        warnings.append("Parked (deferred/rejected) but OwnerDecisionNeeded: yes")
    if status in OPEN_STATUSES and DONE_HINT_RE.search(next_action):
        warnings.append(f"Status '{status}' but NextAction says it is done")
    if decision in PARKED_DECISIONS and status and status not in PARKED_STATUSES:
        warnings.append(f"Decision '{decision}' but Status '{status}'")
    return warnings


EXPERIMENT_GATED_KINDS = {"opportunity", "idea", "ticket"}


def _missing_experiment(item: dict[str, Any]) -> bool:
    """Prioritized work needs a linked experiment or an explicit reason to skip one."""
    if item.get("kind") not in EXPERIMENT_GATED_KINDS:
        return False
    if item.get("bucket") not in {"open", "needs_decision"}:
        return False
    status = _norm(item.get("status", ""))
    recommendation = _norm(item.get("recommendationState", ""))
    if status != "prioritized" and recommendation != "prioritize":
        return False
    return not (item.get("linkedExperiment") or item.get("noExperimentBecause"))


def _parse_sections(text: str) -> list[tuple[str, str]]:
    matches = list(HEADING_RE.finditer(text))
    sections: list[tuple[str, str]] = []
    for i, match in enumerate(matches):
        start = match.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        title = match.group("title").strip()
        # Skip pure template headings
        if "[Opportunity title]" in title or "[Idea title]" in title:
            continue
        if "[Experiment title]" in title or "[Decision title]" in title:
            continue
        if "[Journey name]" in title:
            continue
        if title.startswith("YYYY-MM-DD"):
            continue
        body = text[start:end]
        sections.append((title, body))
    return sections


def _fields_from_body(body: str) -> dict[str, str]:
    fields: dict[str, str] = {}
    for match in FIELD_RE.finditer(body):
        fields[match.group("key").strip()] = match.group("value").strip()
    for match in BOLD_FIELD_RE.finditer(body):
        key = match.group("key").strip()
        if key not in fields:
            fields[key] = match.group("value").strip()
    return fields


def _item(
    *,
    kind: str,
    title: str,
    path: str,
    fields: dict[str, str],
    body: str,
) -> dict[str, Any]:
    item = {
        "fixedId": _first_field(fields, "Id"),
        "priority": _first_field(fields, "Priority"),
        "summary": _first_field(fields, "Summary"),
        "kind": kind,
        "title": title,
        "path": path,
        "status": _first_field(fields, "Status"),
        "recommendationState": _first_field(fields, "RecommendationState"),
        "ownerDecisionNeeded": _first_field(fields, "OwnerDecisionNeeded"),
        "decision": _first_field(fields, "Decision"),
        "confidence": _first_field(fields, "Confidence"),
        "effort": _first_field(fields, "Effort"),
        "audience": _first_field(fields, "Audience"),
        "nextAction": _first_field(fields, "NextAction", "FollowUp"),
        "reason": _first_field(fields, "Reason", "WhyThisOption"),
        "ownerNote": _first_field(fields, "OwnerNote"),
        "linkedExperiment": _first_field(fields, "LinkedExperiment"),
        "noExperimentBecause": _first_field(fields, "NoExperimentBecause"),
        "evidenceLabels": _collect_evidence(body, fields),
    }
    item["bucket"] = _bucket_for(item)
    item["warnings"] = _lint(item)
    item["missingExperiment"] = _missing_experiment(item)
    return item


def parse_dated_log(path: Path, kind: str) -> list[dict[str, Any]]:
    if not path.is_file():
        return []
    text = path.read_text(encoding="utf-8")
    rel = str(path.relative_to(repo_root()))
    items: list[dict[str, Any]] = []
    for title, body in _parse_sections(text):
        fields = _fields_from_body(body)
        items.append(_item(kind=kind, title=title, path=rel, fields=fields, body=body))
    return items


def parse_specs(specs_dir: Path) -> list[dict[str, Any]]:
    """App handoff specs: one file per page, title from H1."""
    if not specs_dir.is_dir():
        return []
    items: list[dict[str, Any]] = []
    for path in sorted(specs_dir.glob("*.md")):
        text = path.read_text(encoding="utf-8")
        h1 = re.search(r"^#\s+(.+)$", text, re.MULTILINE)
        items.append(
            _item(
                kind="spec",
                title=h1.group(1).strip() if h1 else path.stem,
                path=str(path.relative_to(repo_root())),
                fields=_fields_from_body(text),
                body=text,
            )
        )
    return items


def parse_idea_cards(ideas_dir: Path) -> list[dict[str, Any]]:
    if not ideas_dir.is_dir():
        return []
    items: list[dict[str, Any]] = []
    for path in sorted(ideas_dir.glob("*.md")):
        if path.name.upper() == "README.MD" or path.name == "README.md":
            continue
        text = path.read_text(encoding="utf-8")
        rel = str(path.relative_to(repo_root()))
        fields = _fields_from_body(text)
        # Prefer H1 title if present
        h1 = re.search(r"^#\s+(.+)$", text, re.MULTILINE)
        title = h1.group(1).strip() if h1 else path.stem
        items.append(
            _item(kind="idea", title=title, path=rel, fields=fields, body=text)
        )
    return items


BUCKET_ORDER = ("needs_decision", "open", "not_now", "completed")
KIND_ORDER = (
    "opportunity",
    "idea",
    "experiment",
    "spec",
    "ticket",
    "journey",
    "ux_decision",
    "rejection",
    "decision",
)
EFFORT_ORDER = {"s": 0, "m": 1, "l": 2}


def _short_title(title: str) -> str:
    """Drop leading date stamp for denser list labels."""
    return re.sub(r"^\d{4}-\d{2}-\d{2}\s*[—–-]\s*", "", title).strip() or title


def _sort_key(item: dict[str, Any]) -> tuple:
    bucket_rank = (
        BUCKET_ORDER.index(item["bucket"])
        if item["bucket"] in BUCKET_ORDER
        else 99
    )
    kind = item.get("kind", "")
    kind_rank = KIND_ORDER.index(kind) if kind in KIND_ORDER else 50
    effort = _norm(item.get("effort", ""))
    effort_rank = EFFORT_ORDER.get(effort, 9)
    # Only boards use Priority; entries without it keep the previous order.
    priority_rank = item.get("priority") or "P9"
    return (
        bucket_rank,
        priority_rank,
        effort_rank,
        kind_rank,
        item.get("title", "").lower(),
    )


def _assign_numbers(
    items: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], dict[str, dict[str, Any]]]:
    """Stable #1…#N for chat: decision → open → not now → completed."""
    ordered = sorted(items, key=_sort_key)
    by_number: dict[str, dict[str, Any]] = {}
    for index, item in enumerate(ordered, start=1):
        item["number"] = index
        item["id"] = item["fixedId"] or f"#{index}"
        item["shortTitle"] = _short_title(item["title"])
        by_number[str(index)] = item
    return ordered, by_number


def collect_all(root: Path | None = None) -> dict[str, Any]:
    root = root or repo_root()
    items: list[dict[str, Any]] = []
    items.extend(
        parse_dated_log(root / "docs/product/opportunities.md", "opportunity")
    )
    items.extend(parse_idea_cards(root / "docs/product/ideas"))
    items.extend(parse_dated_log(root / "docs/product/experiments.md", "experiment"))
    items.extend(parse_dated_log(root / "docs/product/rejections.md", "rejection"))
    items.extend(parse_dated_log(root / "docs/product/decisions.md", "decision"))
    items.extend(parse_dated_log(root / "docs/design/ux-decisions.md", "ux_decision"))
    items.extend(parse_dated_log(root / "docs/product/backlog.md", "ticket"))
    items.extend(parse_specs(root / "specs"))
    items.extend(parse_dated_log(root / "docs/design/user-journeys.md", "journey"))
    return _payload(items)


def collect_board(name: str, root: Path | None = None) -> dict[str, Any]:
    """Items of one separate board; raises KeyError for an unknown name."""
    root = root or repo_root()
    return _payload(parse_dated_log(root / BOARDS[name], "ticket"))


def _payload(items: list[dict[str, Any]]) -> dict[str, Any]:
    ordered, by_number = _assign_numbers(items)

    buckets = {
        "needs_decision": [],
        "open": [],
        "not_now": [],
        "completed": [],
    }
    for item in ordered:
        buckets[item["bucket"]].append(item)

    kind_counts: dict[str, int] = {}
    for item in ordered:
        kind_counts[item["kind"]] = kind_counts.get(item["kind"], 0) + 1

    return {
        "items": ordered,
        "byNumber": by_number,
        "buckets": buckets,
        "counts": {k: len(v) for k, v in buckets.items()},
        "kindCounts": kind_counts,
        "total": len(ordered),
        "staleCount": sum(1 for item in ordered if item["warnings"]),
        "missingExperimentCount": sum(
            1 for item in ordered if item["missingExperiment"]
        ),
    }
