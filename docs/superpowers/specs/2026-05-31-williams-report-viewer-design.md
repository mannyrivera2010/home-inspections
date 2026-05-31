# The Williams Standard — Report Viewer (Flask + TinyDB + React)

**Date:** 2026-05-31
**Status:** Approved (design)

## Summary

Turn the standalone `report-viewer` React UI kit from *The Williams Standard — Design
System* into a real, backend-driven web application. A **Flask** server serves the React
kit and a JSON API; a **TinyDB** JSON-file document store holds inspection reports; the
React `app.jsx` fetches its report from the API instead of hardcoding it.

The report-viewer is the centerpiece client deliverable of the brand: an inspection report
organized as `inspection → systems → severity-graded findings → photos`, plus cover
metadata (address, report number, inspector, weather).

## Why a document store

One inspection is a single self-contained document with deeply nested data
(`systems → findings`). There are no cross-entity joins and no schema to migrate — the
report's JSON shape *is* its storage shape. TinyDB provides a genuine document store with
zero infrastructure (a single JSON file on disk), which suits a demo while remaining a true
document database. This mirrors the kit's existing `REPORT` object one-to-one.

## Decisions (from brainstorming)

| Decision | Choice |
|---|---|
| Surface | Report viewer (the centerpiece deliverable) |
| Backend framework | Flask |
| Database | TinyDB (JSON-file document store) |
| Frontend strategy | Keep the existing React kit; back it with a JSON API |
| Seeding | TinyDB seeds itself from a Python module on first run |
| Write path | Include a repair-request `POST` (wires the kit's existing flag/repair UI) |

## Project layout

A new self-contained directory; the original design-system files are left untouched and
their needed assets are **copied** in.

```
williams-report-app/
  app.py              # Flask: page routes + JSON API
  db.py               # TinyDB init + seed-on-empty
  seed_data.py        # report documents (existing Cedar Hollow report + a 2nd)
  data/reports.json   # TinyDB file (the document store; created at runtime)
  requirements.txt    # flask, tinydb, pytest
  templates/
    index.html        # report-list landing page (Jinja)
    report.html       # React viewer shell; injects the report number
  static/
    colors_and_type.css        # copied from the design system
    assets/                    # seal.svg, logo-mark.svg, … (copied)
    kit/Icons.jsx              # copied verbatim from report-viewer kit
    kit/ReportComponents.jsx   # copied verbatim
    kit/app.jsx                # MODIFIED: fetch report from API
  tests/
    test_api.py
    conftest.py
```

## Components & responsibilities

- **`db.py`** — opens the TinyDB file, exposes a `reports` table and a `repair_requests`
  table, and a `seed_if_empty()` that loads documents from `seed_data.py` when the reports
  table is empty. Single clear purpose: data access.
- **`seed_data.py`** — pure data: a list of report documents. The first is the kit's
  existing `TWS-2261` Cedar Hollow report, ported verbatim to JSON; a second report is
  added so the list view and `/api/reports` are meaningful.
- **`app.py`** — Flask routes only; delegates all storage to `db.py`. No business logic
  beyond request/response mapping and 404 handling.
- **`static/kit/app.jsx`** — the only modified kit file. Replaces the hardcoded
  `const REPORT = {…}` with a `fetch('/api/reports/' + reportNo)` in a `useEffect`, with a
  loading state. `Icons.jsx` and `ReportComponents.jsx` are copied unchanged.

## API

Response shapes match the kit's existing `REPORT` object field-for-field, so the React
components need no changes.

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/` | Report-list landing page (cards linking to each report) |
| `GET` | `/reports/<report_no>` | React viewer shell for one report (404 if unknown) |
| `GET` | `/api/reports` | List of report summaries (`reportNo`, address, date, severity counts) |
| `GET` | `/api/reports/<report_no>` | Full report document (404 if unknown) |
| `POST` | `/api/reports/<report_no>/repair-request` | Persist a repair-request document `{ reportNo, findingUids: [...] }`; returns the stored record with its id |
| `GET` | `/api/reports/<report_no>/repair-requests` | List repair requests for a report (supports verifying the write path) |

## Data flow

1. Browser hits `GET /reports/TWS-2261` → Flask renders `report.html` with the report
   number injected (`window.REPORT_NO`).
2. React mounts, reads `window.REPORT_NO`, `fetch`es `/api/reports/TWS-2261`.
3. Flask reads the document from TinyDB and returns it as JSON.
4. React renders the existing components against the fetched document.
5. User flags findings and clicks "Build repair request" → React `POST`s the flagged
   `uid`s → Flask stores a repair-request document in TinyDB.

## Error handling

- Unknown `report_no` → `404` (JSON `{error: "..."}` on API routes; a branded not-found
  page on page routes).
- Malformed repair-request body (missing/empty `findingUids`) → `400` with a JSON error.
- TinyDB file/dir is created on startup if absent; seeding runs once when the table is
  empty (idempotent).

## Testing

`pytest` with a fixture that points TinyDB at a temporary file and seeds it:

- `GET /api/reports` returns the seeded reports.
- `GET /api/reports/<known>` returns the full nested shape (systems present, findings carry
  `severity`/`title`/`narrative`/`recommendation`).
- `GET /api/reports/<unknown>` → 404.
- `POST .../repair-request` with valid body persists and is retrievable via the list route.
- `POST .../repair-request` with an empty/missing body → 400.
- Smoke: `GET /` and `GET /reports/<known>` return 200 and contain the brand markup.

## Scope guardrails (YAGNI)

Out of scope for v1: authentication, PDF generation, photo uploads (tiles remain
placeholders, exactly as in the kit), and any report-editing UI. The app is read-only plus
the single repair-request write path.
