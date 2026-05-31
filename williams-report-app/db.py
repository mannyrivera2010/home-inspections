"""TinyDB document store access.

Exposes the ``reports`` and ``repair_requests`` tables and a one-time
``seed_if_empty`` that loads the seed documents when the store is fresh.
All persistence lives here; the Flask app delegates to these helpers.
"""

import os

from tinydb import TinyDB, Query

import seed_data

# Default store location; overridable (e.g. tests point this at a temp file).
DEFAULT_DB_PATH = os.path.join(os.path.dirname(__file__), "data", "reports.json")

VALID_SEVERITIES = {"hazard", "defect", "monitor", "info", "pass"}
EDITABLE_FIELDS = ("title", "location", "severity", "narrative", "recommendation")

_db = None
_db_path = None


def init(db_path=DEFAULT_DB_PATH):
    """Open (or reopen) the TinyDB store and seed it if empty."""
    global _db, _db_path
    if _db is not None and db_path == _db_path:
        return _db
    if _db is not None:
        _db.close()
    os.makedirs(os.path.dirname(db_path), exist_ok=True)
    _db = TinyDB(db_path, indent=2, ensure_ascii=False)
    _db_path = db_path
    seed_if_empty()
    return _db


def _store():
    if _db is None:
        init()
    return _db


def reports_table():
    return _store().table("reports")


def repairs_table():
    return _store().table("repair_requests")


def seed_if_empty():
    """Load seed reports the first time the store is opened."""
    table = _store().table("reports")
    if len(table) == 0:
        table.insert_multiple(seed_data.REPORTS)


def list_reports():
    """Return lightweight summaries for the listing routes."""
    summaries = []
    for r in reports_table().all():
        counts = _severity_counts(r)
        summaries.append({
            "reportNo": r["reportNo"],
            "address": r["address"],
            "city": r["city"],
            "date": r["date"],
            "inspector": r["inspector"],
            "counts": counts,
            "findingsTotal": sum(counts.values()),
        })
    summaries.sort(key=lambda s: s["reportNo"])
    return summaries


def get_report(report_no):
    """Return the full report document, or None if not found."""
    return reports_table().get(Query().reportNo == report_no)


def add_repair_request(report_no, finding_uids):
    """Persist a repair-request document and return the stored record (with id)."""
    record = {"reportNo": report_no, "findingUids": finding_uids}
    doc_id = repairs_table().insert(record)
    return {"id": doc_id, **record}


def list_repair_requests(report_no):
    rows = repairs_table().search(Query().reportNo == report_no)
    return [{"id": r.doc_id, **r} for r in rows]


def _severity_counts(report):
    counts = {}
    for system in report["systems"]:
        for finding in system["findings"]:
            sev = finding["severity"]
            counts[sev] = counts.get(sev, 0) + 1
    return counts


def _save(report):
    reports_table().update(report, Query().reportNo == report["reportNo"])


def find_finding(report_no, uid):
    """Return (report, finding) for the finding, or None if not found."""
    report = get_report(report_no)
    if report is None:
        return None
    for system in report["systems"]:
        for finding in system["findings"]:
            if finding["uid"] == uid:
                return report, finding
    return None


def update_finding(report_no, uid, fields):
    """Apply ``fields`` to the matching finding and persist; return it or None."""
    found = find_finding(report_no, uid)
    if found is None:
        return None
    report, finding = found
    finding.update(fields)
    _save(report)
    return finding


def add_photo(report_no, uid, photo):
    found = find_finding(report_no, uid)
    if found is None:
        return None
    report, finding = found
    finding.setdefault("photos", []).append(photo)
    _save(report)
    return photo


def remove_photo(report_no, uid, photo_id):
    """Remove a photo by id; return the removed record (for file cleanup) or None."""
    found = find_finding(report_no, uid)
    if found is None:
        return None
    report, finding = found
    photos = finding.get("photos", [])
    match = next((p for p in photos if p["id"] == photo_id), None)
    if match is None:
        return None
    finding["photos"] = [p for p in photos if p["id"] != photo_id]
    _save(report)
    return match
