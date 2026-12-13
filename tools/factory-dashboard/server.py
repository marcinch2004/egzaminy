#!/usr/bin/env python3
"""Local factory dashboard server — re-reads markdown on each /api/items request."""

from __future__ import annotations

import json
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

HERE = Path(__file__).resolve().parent
STATIC = HERE / "static"

# Allow `python tools/factory-dashboard/server.py` from repo root
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

from decide import apply_decision  # noqa: E402
from parse import BOARDS, collect_all, collect_board  # noqa: E402

HOST = "127.0.0.1"
PORT = 8765


class DashboardHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(STATIC), **kwargs)

    def do_GET(self):  # noqa: N802
        url = urlparse(self.path)
        path = url.path
        if path in {"/", "/index.html"} or path.strip("/") in BOARDS:
            return self._send_file(STATIC / "index.html", "text/html; charset=utf-8")
        if path == "/api/items":
            board = parse_qs(url.query).get("board", [""])[0]
            if board and board not in BOARDS:
                return self._send_json({"error": "Unknown board"}, status=404)
            return self._send_json(collect_board(board) if board else collect_all())
        if path.startswith("/static/"):
            name = path.removeprefix("/static/")
            target = (STATIC / name).resolve()
            if not str(target).startswith(str(STATIC.resolve())) or not target.is_file():
                self.send_error(404)
                return
            ctype = "text/css; charset=utf-8" if target.suffix == ".css" else "application/octet-stream"
            return self._send_file(target, ctype)
        self.send_error(404)

    def do_POST(self):  # noqa: N802
        path = urlparse(self.path).path
        if path != "/api/decide":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > 100_000:
            return self._send_json({"ok": False, "error": "Invalid body"}, status=400)
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return self._send_json({"ok": False, "error": "Invalid JSON"}, status=400)

        result = apply_decision(
            path=str(payload.get("path") or ""),
            title=str(payload.get("title") or ""),
            action=str(payload.get("action") or ""),
            note=str(payload.get("note") or ""),
            kind=str(payload.get("kind") or ""),
        )
        status = 200 if result.get("ok") else 400
        return self._send_json(result, status=status)

    def _send_file(self, path: Path, content_type: str) -> None:
        data = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def _send_json(self, payload: object, status: int = 200) -> None:
        data = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))


def main() -> None:
    try:
        server = ThreadingHTTPServer((HOST, PORT), DashboardHandler)
    except OSError as exc:
        print(f"Failed to bind {HOST}:{PORT}: {exc}", flush=True)
        sys.exit(1)
    print(f"Factory dashboard: http://{HOST}:{PORT}", flush=True)
    print("Re-reads docs on each /api/items request. POST /api/decide writes fields. Ctrl+C to stop.", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.", flush=True)


if __name__ == "__main__":
    main()
