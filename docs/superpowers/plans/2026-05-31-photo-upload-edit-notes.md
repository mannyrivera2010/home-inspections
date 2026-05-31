# Photo Upload & Editable Notes — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let users upload defect photos and edit every text field of a finding, through an "Edit report" mode in the existing Williams Standard report viewer.

**Architecture:** Findings currently store `photos` as an integer count and render placeholder tiles. We change `photos` to an array of `{id, url, caption}` objects. Photo files are saved to the filesystem under `uploads/<reportNo>/<uid>/` and served via a `/uploads/<path>` route; only the URL is stored in the TinyDB document. New JSON endpoints add a photo (multipart), delete a photo, and PATCH a finding's editable fields (title, location, severity, narrative, recommendation). The React kit gains an edit-mode toggle that swaps text into inputs and reveals an upload tile + per-photo delete.

**Tech Stack:** Flask, TinyDB, Werkzeug file handling, in-browser React (Babel), pytest.

**Design decisions (from brainstorming):**
- **Edit access:** an "Edit report" toggle in the top bar (read view stays pristine).
- **Editable fields:** all text — title, location, severity, narrative, recommendation.
- **Photo storage:** filesystem + URL recorded in the document.

**Module responsibilities:**
- `db.py` — pure data access; gains finding lookup + mutation helpers (no file IO).
- `uploads.py` *(new)* — file validation (extension + magic bytes), save, delete; owns the upload directory.
- `app.py` — routes only; coordinates `uploads.py` (files) and `db.py` (metadata), maps errors to 400/404/413.
- `seed_data.py` — `photos` becomes `[]`.
- `static/kit/ReportComponents.jsx` — `TopBar` edit toggle, `FindingCard` edit/upload/delete + real `<img>`, `Lightbox` shows a real image.
- `static/kit/app.jsx` — edit state, PATCH/upload/delete handlers, lightbox source.

**Note on data reset:** the `photos` model changes from int → array. The dev store `data/reports.json` is gitignored and disposable; run `make seed` after Task 1 to rebuild it. The kit is also made tolerant of a stale int (treated as no photos).

**Note on frontend testing:** the kit runs via in-browser Babel with no JS test runner. Backend tasks are full TDD (pytest). Frontend tasks (7–11) are implement-then-manual-verify against the running server; each lists concrete browser checks.

---

### Task 1: Migrate the photo data model to a list

**Files:**
- Modify: `williams-report-app/seed_data.py` (every `"photos": <int>` → `"photos": []`)
- Modify: `williams-report-app/tests/test_api.py`

- [ ] **Step 1: Write the failing test**

Add to `tests/test_api.py`:

```python
def test_seed_photos_are_lists(client):
    report = client.get("/api/reports/TWS-2261").get_json()
    for system in report["systems"]:
        for finding in system["findings"]:
            assert isinstance(finding["photos"], list)
```

- [ ] **Step 2: Run test to verify it fails**

Run: `make test` (or `.venv/bin/python -m pytest tests/test_api.py::test_seed_photos_are_lists -v`)
Expected: FAIL — `photos` is an int, `isinstance(..., list)` is False.

- [ ] **Step 3: Edit `seed_data.py`**

Replace every photo count with an empty list. The fields to change (all of them):
`"photos": 2` and `"photos": 1` → `"photos": []` for findings `r1, r2, e1, e2, p1, h1, x1` (report TWS-2261) and `r1, e1, p1, p2, h1, x1` (report TWS-2278).

Example — the first finding becomes:

```python
{"id": 1, "uid": "r1", "severity": "monitor", "title": "Asphalt shingle wear", "location": "South-facing slope", "photos": [],
 "narrative": "Granule loss consistent with the age of the roof covering. No active leaks observed at time of inspection.",
 "recommendation": "Budget for replacement within 3–5 years and monitor for leaks after major storms."},
```

- [ ] **Step 4: Run test to verify it passes**

Run: `make seed` then `make test`
Expected: PASS, and all prior tests still pass.

- [ ] **Step 5: Commit**

```bash
git add williams-report-app/seed_data.py williams-report-app/tests/test_api.py
git commit -m "feat: model finding photos as a list"
```

---

### Task 2: Finding lookup + mutation helpers in db.py

**Files:**
- Modify: `williams-report-app/db.py`
- Test: `williams-report-app/tests/test_db.py` (create)

- [ ] **Step 1: Write the failing test**

Create `tests/test_db.py`:

```python
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
import db


def setup_db(tmp_path):
    db.init(str(tmp_path / "reports.json"))


def test_find_finding(tmp_path):
    setup_db(tmp_path)
    found = db.find_finding("TWS-2261", "r1")
    assert found is not None
    report, finding = found
    assert finding["uid"] == "r1"
    assert report["reportNo"] == "TWS-2261"


def test_find_finding_unknown(tmp_path):
    setup_db(tmp_path)
    assert db.find_finding("TWS-2261", "zzz") is None
    assert db.find_finding("NOPE", "r1") is None


def test_update_finding_persists(tmp_path):
    setup_db(tmp_path)
    updated = db.update_finding("TWS-2261", "r1", {"title": "New title", "severity": "defect"})
    assert updated["title"] == "New title"
    again = db.find_finding("TWS-2261", "r1")[1]
    assert again["title"] == "New title"
    assert again["severity"] == "defect"


def test_add_and_remove_photo(tmp_path):
    setup_db(tmp_path)
    photo = {"id": "ph_abc", "url": "/uploads/TWS-2261/r1/ph_abc.png", "caption": ""}
    db.add_photo("TWS-2261", "r1", photo)
    finding = db.find_finding("TWS-2261", "r1")[1]
    assert finding["photos"] == [photo]
    removed = db.remove_photo("TWS-2261", "r1", "ph_abc")
    assert removed["id"] == "ph_abc"
    assert db.find_finding("TWS-2261", "r1")[1]["photos"] == []
    assert db.remove_photo("TWS-2261", "r1", "ph_abc") is None
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/python -m pytest tests/test_db.py -v`
Expected: FAIL — `db.find_finding` etc. do not exist (AttributeError).

- [ ] **Step 3: Add helpers to `db.py`**

Add near the top (after imports):

```python
VALID_SEVERITIES = {"hazard", "defect", "monitor", "info", "pass"}
EDITABLE_FIELDS = ("title", "location", "severity", "narrative", "recommendation")
```

Add these functions at the end of `db.py`:

```python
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `.venv/bin/python -m pytest tests/test_db.py -v`
Expected: PASS (4 tests).

- [ ] **Step 5: Commit**

```bash
git add williams-report-app/db.py williams-report-app/tests/test_db.py
git commit -m "feat: finding lookup and mutation helpers in db"
```

---

### Task 3: Upload validation/save module (uploads.py)

**Files:**
- Create: `williams-report-app/uploads.py`
- Test: `williams-report-app/tests/test_uploads.py`

- [ ] **Step 1: Write the failing test**

Create `tests/test_uploads.py`:

```python
import base64, io, os, sys
import pytest
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
import uploads

# 1x1 transparent PNG
PNG_1x1 = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M8AAAMBAQDJ/pLvAAAAAElFTkSuQmCC"
)


class FakeFile:
    """Minimal stand-in for a Werkzeug FileStorage."""
    def __init__(self, data, filename):
        self.stream = io.BytesIO(data)
        self.filename = filename
    def save(self, dst):
        with open(dst, "wb") as fh:
            fh.write(self.stream.read())


def test_save_valid_png(tmp_path):
    uploads.configure(str(tmp_path))
    photo = uploads.validate_and_save("TWS-2261", "r1", FakeFile(PNG_1x1, "leak.png"))
    assert photo["id"].startswith("ph_")
    assert photo["url"].startswith("/uploads/TWS-2261/r1/")
    rel = photo["url"][len("/uploads/"):]
    assert os.path.isfile(os.path.join(str(tmp_path), rel))


def test_reject_bad_extension(tmp_path):
    uploads.configure(str(tmp_path))
    with pytest.raises(uploads.UploadError):
        uploads.validate_and_save("TWS-2261", "r1", FakeFile(b"hello", "notes.txt"))


def test_reject_non_image_content(tmp_path):
    uploads.configure(str(tmp_path))
    with pytest.raises(uploads.UploadError):
        uploads.validate_and_save("TWS-2261", "r1", FakeFile(b"not an image", "fake.png"))


def test_reject_missing_file(tmp_path):
    uploads.configure(str(tmp_path))
    with pytest.raises(uploads.UploadError):
        uploads.validate_and_save("TWS-2261", "r1", None)


def test_delete_file(tmp_path):
    uploads.configure(str(tmp_path))
    photo = uploads.validate_and_save("TWS-2261", "r1", FakeFile(PNG_1x1, "leak.png"))
    uploads.delete_file(photo["url"])
    rel = photo["url"][len("/uploads/"):]
    assert not os.path.isfile(os.path.join(str(tmp_path), rel))
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/python -m pytest tests/test_uploads.py -v`
Expected: FAIL — `No module named 'uploads'`.

- [ ] **Step 3: Create `uploads.py`**

```python
"""Uploaded-image validation and storage.

Validates by extension *and* magic bytes, saves files under a configurable
upload directory, and deletes them. Stores nothing in the database — the
route layer records the returned ``{id, url}`` via ``db.add_photo``.
"""

import os
import uuid

ALLOWED_EXT = {"png", "jpg", "jpeg", "webp", "gif"}
MAX_UPLOAD_BYTES = 10 * 1024 * 1024  # 10 MB

_MAGIC = {
    b"\x89PNG\r\n\x1a\n": "png",
    b"\xff\xd8\xff": "jpg",
    b"GIF87a": "gif",
    b"GIF89a": "gif",
}

_UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "uploads")


class UploadError(ValueError):
    """Raised on an invalid upload; the route maps this to HTTP 400."""


def configure(upload_dir):
    global _UPLOAD_DIR
    _UPLOAD_DIR = upload_dir


def upload_dir():
    return _UPLOAD_DIR


def _detect(head):
    for sig, ext in _MAGIC.items():
        if head.startswith(sig):
            return ext
    if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
        return "webp"
    return None


def validate_and_save(report_no, uid, file_storage):
    """Validate an uploaded image and save it; return ``{id, url}``."""
    if file_storage is None or not getattr(file_storage, "filename", ""):
        raise UploadError("No file provided")
    name = file_storage.filename
    ext = name.rsplit(".", 1)[-1].lower() if "." in name else ""
    if ext not in ALLOWED_EXT:
        raise UploadError("Unsupported file type")
    head = file_storage.stream.read(16)
    file_storage.stream.seek(0)
    detected = _detect(head)
    if detected is None:
        raise UploadError("File is not a valid image")

    photo_id = "ph_" + uuid.uuid4().hex[:12]
    filename = f"{photo_id}.{detected}"
    rel = f"{report_no}/{uid}/{filename}"
    dest_dir = os.path.join(_UPLOAD_DIR, report_no, uid)
    os.makedirs(dest_dir, exist_ok=True)
    file_storage.save(os.path.join(dest_dir, filename))
    return {"id": photo_id, "url": "/uploads/" + rel}


def delete_file(url):
    rel = url[len("/uploads/"):] if url.startswith("/uploads/") else url
    path = os.path.join(_UPLOAD_DIR, rel)
    if os.path.isfile(path):
        os.remove(path)
```

- [ ] **Step 4: Run test to verify it passes**

Run: `.venv/bin/python -m pytest tests/test_uploads.py -v`
Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add williams-report-app/uploads.py williams-report-app/tests/test_uploads.py
git commit -m "feat: image upload validation and storage module"
```

---

### Task 4: Wire conftest for uploads + add the photo-upload endpoint

**Files:**
- Modify: `williams-report-app/tests/conftest.py`
- Modify: `williams-report-app/app.py`
- Test: `williams-report-app/tests/test_photos.py` (create)

- [ ] **Step 1: Update conftest to isolate uploads per test**

Replace `tests/conftest.py` with:

```python
"""Test fixtures: point TinyDB and the upload dir at temp files; seed."""

import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import db  # noqa: E402
import uploads  # noqa: E402
import app as app_module  # noqa: E402


@pytest.fixture()
def client(tmp_path):
    db.init(str(tmp_path / "reports.json"))          # fresh, seeded store
    uploads.configure(str(tmp_path / "uploads"))      # isolated upload dir
    app_module.app.config.update(TESTING=True, MAX_CONTENT_LENGTH=uploads.MAX_UPLOAD_BYTES)
    with app_module.app.test_client() as c:
        yield c
```

- [ ] **Step 2: Write the failing test**

Create `tests/test_photos.py`:

```python
import base64, io

PNG_1x1 = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M8AAAMBAQDJ/pLvAAAAAElFTkSuQmCC"
)


def _upload(client, uid="r2", filename="leak.png", data=None, caption=None):
    payload = {"file": (io.BytesIO(data if data is not None else PNG_1x1), filename)}
    if caption is not None:
        payload["caption"] = caption
    return client.post(
        f"/api/reports/TWS-2261/findings/{uid}/photos",
        data=payload, content_type="multipart/form-data",
    )


def _finding(client, uid):
    report = client.get("/api/reports/TWS-2261").get_json()
    return [f for s in report["systems"] for f in s["findings"] if f["uid"] == uid][0]


def test_upload_photo(client):
    resp = _upload(client, caption="cracked boot")
    assert resp.status_code == 201
    photo = resp.get_json()
    assert photo["url"].startswith("/uploads/TWS-2261/r2/")
    assert photo["caption"] == "cracked boot"
    assert client.get(photo["url"]).status_code == 200          # served back
    assert any(p["id"] == photo["id"] for p in _finding(client, "r2")["photos"])


def test_upload_bad_extension(client):
    assert _upload(client, filename="notes.txt", data=b"hello").status_code == 400


def test_upload_non_image_content(client):
    assert _upload(client, filename="fake.png", data=b"not an image").status_code == 400


def test_upload_unknown_finding(client):
    resp = _upload(client, uid="zzz")
    assert resp.status_code == 404
```

- [ ] **Step 3: Run test to verify it fails**

Run: `.venv/bin/python -m pytest tests/test_photos.py -v`
Expected: FAIL — route returns 404/405 for all (endpoint not defined).

- [ ] **Step 4: Add the endpoint to `app.py`**

Update the imports at the top:

```python
import os

from flask import Flask, abort, jsonify, render_template, request, send_from_directory

import db
import uploads
```

After `db.init()`, add upload config:

```python
db.init()
uploads.configure(os.path.join(os.path.dirname(__file__), "uploads"))
app.config["MAX_CONTENT_LENGTH"] = uploads.MAX_UPLOAD_BYTES
```

Add these routes in the JSON API section:

```python
@app.route("/uploads/<path:relpath>")
def serve_upload(relpath):
    return send_from_directory(uploads.upload_dir(), relpath)


@app.route("/api/reports/<report_no>/findings/<uid>/photos", methods=["POST"])
def api_add_photo(report_no, uid):
    if db.find_finding(report_no, uid) is None:
        abort(404, description="Finding not found")
    try:
        photo = uploads.validate_and_save(report_no, uid, request.files.get("file"))
    except uploads.UploadError as exc:
        abort(400, description=str(exc))
    photo["caption"] = (request.form.get("caption") or "").strip()
    db.add_photo(report_no, uid, photo)
    return jsonify(photo), 201
```

- [ ] **Step 5: Run test to verify it passes**

Run: `.venv/bin/python -m pytest tests/test_photos.py -v`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
git add williams-report-app/app.py williams-report-app/tests/conftest.py williams-report-app/tests/test_photos.py
git commit -m "feat: photo upload endpoint and static serving"
```

---

### Task 5: Delete-photo endpoint

**Files:**
- Modify: `williams-report-app/app.py`
- Modify: `williams-report-app/tests/test_photos.py`

- [ ] **Step 1: Write the failing test**

Add to `tests/test_photos.py`:

```python
def test_delete_photo(client):
    photo = _upload(client).get_json()
    resp = client.delete(f"/api/reports/TWS-2261/findings/r2/photos/{photo['id']}")
    assert resp.status_code == 204
    assert all(p["id"] != photo["id"] for p in _finding(client, "r2")["photos"])
    assert client.get(photo["url"]).status_code == 404      # file gone


def test_delete_unknown_photo(client):
    resp = client.delete("/api/reports/TWS-2261/findings/r2/photos/ph_nope")
    assert resp.status_code == 404
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/python -m pytest tests/test_photos.py::test_delete_photo -v`
Expected: FAIL — 405/404, route not defined.

- [ ] **Step 3: Add the endpoint to `app.py`**

```python
@app.route("/api/reports/<report_no>/findings/<uid>/photos/<photo_id>", methods=["DELETE"])
def api_delete_photo(report_no, uid, photo_id):
    removed = db.remove_photo(report_no, uid, photo_id)
    if removed is None:
        abort(404, description="Photo not found")
    uploads.delete_file(removed["url"])
    return "", 204
```

- [ ] **Step 4: Run test to verify it passes**

Run: `.venv/bin/python -m pytest tests/test_photos.py -v`
Expected: PASS (6 tests).

- [ ] **Step 5: Commit**

```bash
git add williams-report-app/app.py williams-report-app/tests/test_photos.py
git commit -m "feat: delete-photo endpoint"
```

---

### Task 6: PATCH endpoint for editable finding fields

**Files:**
- Modify: `williams-report-app/app.py`
- Test: `williams-report-app/tests/test_edit.py` (create)

- [ ] **Step 1: Write the failing test**

Create `tests/test_edit.py`:

```python
def _finding(client, uid):
    report = client.get("/api/reports/TWS-2261").get_json()
    return [f for s in report["systems"] for f in s["findings"] if f["uid"] == uid][0]


def test_patch_updates_fields(client):
    resp = client.patch("/api/reports/TWS-2261/findings/r1", json={
        "title": "Updated title", "location": "New loc", "severity": "defect",
        "narrative": "New narrative.", "recommendation": "New rec.",
    })
    assert resp.status_code == 200
    assert resp.get_json()["title"] == "Updated title"
    saved = _finding(client, "r1")
    assert saved["severity"] == "defect"
    assert saved["narrative"] == "New narrative."


def test_patch_partial(client):
    resp = client.patch("/api/reports/TWS-2261/findings/r1", json={"title": "Only title"})
    assert resp.status_code == 200
    assert _finding(client, "r1")["title"] == "Only title"


def test_patch_invalid_severity(client):
    resp = client.patch("/api/reports/TWS-2261/findings/r1", json={"severity": "bogus"})
    assert resp.status_code == 400


def test_patch_no_editable_fields(client):
    resp = client.patch("/api/reports/TWS-2261/findings/r1", json={"uid": "hacked"})
    assert resp.status_code == 400


def test_patch_unknown_finding(client):
    resp = client.patch("/api/reports/TWS-2261/findings/zzz", json={"title": "x"})
    assert resp.status_code == 404
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/python -m pytest tests/test_edit.py -v`
Expected: FAIL — 405/404, route not defined.

- [ ] **Step 3: Add the endpoint to `app.py`**

```python
@app.route("/api/reports/<report_no>/findings/<uid>", methods=["PATCH"])
def api_update_finding(report_no, uid):
    if db.find_finding(report_no, uid) is None:
        abort(404, description="Finding not found")
    body = request.get_json(silent=True) or {}
    fields = {k: body[k] for k in db.EDITABLE_FIELDS if k in body}
    if not fields:
        abort(400, description="No editable fields provided")
    if "severity" in fields and fields["severity"] not in db.VALID_SEVERITIES:
        abort(400, description="Invalid severity")
    for key in ("title", "location", "narrative", "recommendation"):
        if key in fields and not isinstance(fields[key], str):
            abort(400, description=f"{key} must be a string")
    finding = db.update_finding(report_no, uid, fields)
    return jsonify(finding)
```

- [ ] **Step 4: Run test to verify it passes**

Run: `.venv/bin/python -m pytest tests/test_edit.py -v`
Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add williams-report-app/app.py williams-report-app/tests/test_edit.py
git commit -m "feat: PATCH endpoint for editable finding fields"
```

---

### Task 7: 413 handler for oversized uploads

**Files:**
- Modify: `williams-report-app/app.py`
- Modify: `williams-report-app/tests/test_photos.py`

- [ ] **Step 1: Write the failing test**

Add to `tests/test_photos.py`:

```python
def test_upload_too_large(client):
    client.application.config["MAX_CONTENT_LENGTH"] = 100   # tighten for this test
    resp = client.post(
        "/api/reports/TWS-2261/findings/r2/photos",
        data={"file": (io.BytesIO(b"x" * 500), "big.png")},
        content_type="multipart/form-data",
    )
    assert resp.status_code == 413
    assert "error" in resp.get_json()
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/python -m pytest tests/test_photos.py::test_upload_too_large -v`
Expected: FAIL — default 413 page is HTML, `resp.get_json()` is None → assertion/JSON error.

- [ ] **Step 3: Add the handler to `app.py`** (alongside the other error handlers)

```python
@app.errorhandler(413)
def handle_413(err):
    return jsonify(error="File too large"), 413
```

- [ ] **Step 4: Run test to verify it passes**

Run: `make test`
Expected: PASS — full suite green (Tasks 1–7).

- [ ] **Step 5: Commit**

```bash
git add williams-report-app/app.py williams-report-app/tests/test_photos.py
git commit -m "feat: JSON 413 handler for oversized uploads"
```

---

### Task 8: Lightbox renders a real image

**Files:**
- Modify: `williams-report-app/static/kit/ReportComponents.jsx` (the `Lightbox` function, ~line 206)

- [ ] **Step 1: Replace the `Lightbox` function**

```jsx
function Lightbox({ open, src, onClose }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(11,31,45,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--ink-100)', borderRadius: 'var(--radius-lg)', width: 'min(720px, 90vw)', maxHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-400)', position: 'relative', overflow: 'hidden' }}>
        {src
          ? <img src={src} alt="Finding photograph" style={{ maxWidth: '100%', maxHeight: '80vh', display: 'block' }} />
          : <div style={{ textAlign: 'center', padding: 60 }}><Icon name="image" size={48} stroke={1.4} style={{ margin: '0 auto' }} /><div style={{ marginTop: 10, fontSize: 13, color: 'var(--stone-500)' }}>Finding photograph</div></div>}
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-800)' }}><Icon name="x" size={20} /></button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit** (verified together with Task 9–10 in the browser)

```bash
git add williams-report-app/static/kit/ReportComponents.jsx
git commit -m "feat: lightbox displays a real image"
```

---

### Task 9: FindingCard — edit mode, real photo tiles, upload & delete

**Files:**
- Modify: `williams-report-app/static/kit/ReportComponents.jsx` (the `FindingCard` function ~line 143 and `SystemSection` ~line 181)

- [ ] **Step 1: Replace the `FindingCard` function**

```jsx
function FindingCard({ finding, code, flagged, onFlag, onPhoto, editing, onUpdate, onUpload, onDeletePhoto }) {
  const s = SEV[finding.severity] || SEV.info;
  const photos = Array.isArray(finding.photos) ? finding.photos : [];
  const [draft, setDraft] = React.useState(finding);
  const [savedFlash, setSavedFlash] = React.useState(false);
  const fileRef = React.useRef(null);

  React.useEffect(() => { setDraft(finding); }, [finding]);

  const set = (k) => (e) => setDraft({ ...draft, [k]: e.target.value });
  const editFields = ['title', 'location', 'severity', 'narrative', 'recommendation'];
  const dirty = editFields.some((k) => draft[k] !== finding[k]);
  const save = () => {
    onUpdate(finding.uid, {
      title: draft.title, location: draft.location, severity: draft.severity,
      narrative: draft.narrative, recommendation: draft.recommendation,
    });
    setSavedFlash(true); setTimeout(() => setSavedFlash(false), 1800);
  };
  const pick = (e) => { const f = e.target.files[0]; if (f) onUpload(finding.uid, f); e.target.value = ''; };

  const inputStyle = { font: 'inherit', width: '100%', padding: '7px 9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--line-2)', background: 'var(--surface)', color: 'var(--ink-900)' };

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderLeft: `3px solid ${s.color}`, borderRadius: 'var(--radius-md)', padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--stone-500)' }}>{code}</span>
          {editing
            ? <select value={draft.severity} onChange={set('severity')} style={{ ...inputStyle, width: 'auto', padding: '4px 8px' }}>
                {['hazard', 'defect', 'monitor', 'info', 'pass'].map((k) => <option key={k} value={k}>{SEV[k].label}</option>)}
              </select>
            : <SevBadge sev={finding.severity} small />}
        </div>
        <button onClick={onFlag} title="Flag for repair list" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', padding: '5px 11px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap',
          background: flagged ? 'var(--brass-100)' : 'transparent', color: flagged ? 'var(--brass-700)' : 'var(--stone-500)', border: `1px solid ${flagged ? 'var(--brass-300)' : 'var(--line-2)'}` }}>
          <Icon name="flag" size={13} stroke={2} /> {flagged ? 'On list' : 'Flag'}
        </button>
      </div>

      {editing
        ? <input value={draft.title} onChange={set('title')} placeholder="Finding title" style={{ ...inputStyle, fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600, marginBottom: 6 }} />
        : <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600, color: 'var(--ink-900)', margin: '0 0 4px' }}>{finding.title}</h4>}

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--stone-500)', marginBottom: 10 }}>
        <Icon name="mapPin" size={13} />
        {editing
          ? <input value={draft.location} onChange={set('location')} placeholder="Location" style={{ ...inputStyle, padding: '4px 8px' }} />
          : finding.location}
      </div>

      {editing
        ? <textarea value={draft.narrative} onChange={set('narrative')} rows={3} placeholder="Narrative" style={{ ...inputStyle, lineHeight: 1.55, resize: 'vertical' }} />
        : <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--fg2)', margin: 0 }}>{finding.narrative}</p>}

      {(photos.length > 0 || editing) && (
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          {photos.map((p) => (
            <div key={p.id} style={{ position: 'relative' }}>
              <button onClick={() => onPhoto(p.url)} style={{ width: 96, height: 70, borderRadius: 'var(--radius-sm)', border: '1px solid var(--line)', padding: 0, overflow: 'hidden', cursor: 'pointer', background: 'var(--ink-100)' }}>
                <img src={p.url} alt={p.caption || 'Finding photograph'} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </button>
              {editing && (
                <button onClick={() => onDeletePhoto(finding.uid, p.id)} title="Remove photo" style={{ position: 'absolute', top: -7, right: -7, width: 22, height: 22, borderRadius: '50%', background: 'var(--defect)', color: '#fff', border: '2px solid var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
                  <Icon name="x" size={12} stroke={2.6} />
                </button>
              )}
            </div>
          ))}
          {editing && (
            <React.Fragment>
              <button onClick={() => fileRef.current && fileRef.current.click()} style={{ width: 96, height: 70, borderRadius: 'var(--radius-sm)', background: 'var(--paper-2)', border: '1px dashed var(--line-2)', color: 'var(--stone-500)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer', flex: 'none' }}>
                <Icon name="camera" size={18} stroke={1.8} /><span style={{ fontSize: 11 }}>Add photo</span>
              </button>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={pick} style={{ display: 'none' }} />
            </React.Fragment>
          )}
        </div>
      )}

      {editing
        ? <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--brass-600)', letterSpacing: '.04em', marginBottom: 4 }}>RECOMMENDATION</div>
            <textarea value={draft.recommendation} onChange={set('recommendation')} rows={2} placeholder="Recommendation" style={{ ...inputStyle, lineHeight: 1.5, resize: 'vertical' }} />
          </div>
        : finding.recommendation && (
            <div style={{ marginTop: 14, padding: '11px 14px', background: 'var(--paper-2)', borderRadius: 'var(--radius-sm)', fontSize: 13.5, color: 'var(--ink-800)', display: 'flex', gap: 9 }}>
              <span style={{ color: 'var(--brass-600)', flex: 'none', marginTop: 1 }}><Icon name="arrowRight" size={15} stroke={2.2} /></span>
              <span><b>Recommendation.</b> {finding.recommendation}</span>
            </div>
          )}

      {editing && (
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={save} disabled={!dirty} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 700, cursor: dirty ? 'pointer' : 'default', padding: '8px 14px', borderRadius: 'var(--radius-md)', background: dirty ? 'var(--ink-800)' : 'var(--line)', color: dirty ? 'var(--fg-on-ink)' : 'var(--stone-500)', border: 'none' }}>
            <Icon name="check" size={15} stroke={2.4} /> Save changes
          </button>
          {savedFlash && <span style={{ fontSize: 12.5, color: 'var(--pass)', display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="checkCircle" size={14} /> Saved</span>}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Thread the new props through `SystemSection`**

Change the signature and the `FindingCard` call:

```jsx
function SystemSection({ system, flagged, onFlag, onPhoto, editing, onUpdate, onUpload, onDeletePhoto }) {
```

```jsx
              <FindingCard key={f.id} finding={f} code={`${system.code}.${f.id}`} flagged={flagged.includes(f.uid)} onFlag={() => onFlag(f.uid)} onPhoto={onPhoto} editing={editing} onUpdate={onUpdate} onUpload={onUpload} onDeletePhoto={onDeletePhoto} />
```

- [ ] **Step 3: Commit** (verified in the browser after Task 11)

```bash
git add williams-report-app/static/kit/ReportComponents.jsx
git commit -m "feat: finding card edit mode, real photos, upload and delete"
```

---

### Task 10: TopBar — Edit report toggle

**Files:**
- Modify: `williams-report-app/static/kit/ReportComponents.jsx` (the `TopBar` function ~line 58)

- [ ] **Step 1: Replace the `TopBar` function**

```jsx
function TopBar({ onPrint, repairCount, onRepairs, editing, onToggleEdit }) {
  const btn = (icon, label, onClick, opts = {}) => (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
      padding: '9px 14px', borderRadius: 'var(--radius-md)',
      background: opts.primary ? 'var(--ink-800)' : (opts.active ? 'var(--brass-100)' : 'var(--surface)'),
      color: opts.primary ? 'var(--fg-on-ink)' : (opts.active ? 'var(--brass-700)' : 'var(--ink-800)'),
      border: opts.primary ? '1px solid var(--ink-800)' : `1px solid ${opts.active ? 'var(--brass-300)' : 'var(--line-2)'}`,
    }}>
      <Icon name={icon} size={16} stroke={2} /> {label}
      {opts.badge > 0 && <span style={{ background: 'var(--brass-500)', color: 'var(--fg-on-brass)', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, borderRadius: 999, padding: '1px 7px', marginLeft: 2 }}>{opts.badge}</span>}
    </button>
  );
  return (
    <div style={{ height: 64, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', background: 'rgba(247,243,236,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--line)' }}>
      <div style={{ fontSize: 13.5, color: 'var(--stone-600)' }}>Prepared for <b style={{ color: 'var(--ink-800)' }}>Dana Reyes</b></div>
      <div style={{ display: 'flex', gap: 10 }}>
        {btn(editing ? 'check' : 'fileText', editing ? 'Done editing' : 'Edit report', onToggleEdit, { active: editing })}
        {btn('flag', 'Repair list', onRepairs, { badge: repairCount })}
        {btn('share', 'Share', onPrint)}
        {btn('download', 'Download PDF', onPrint, { primary: true })}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add williams-report-app/static/kit/ReportComponents.jsx
git commit -m "feat: edit-mode toggle in the report top bar"
```

---

### Task 11: app.jsx — edit state, handlers, lightbox source

**Files:**
- Modify: `williams-report-app/static/kit/app.jsx`

- [ ] **Step 1: Add state** (inside `App`, replacing the old `lightbox` boolean)

Remove `const [lightbox, setLightbox] = React.useState(false);` and add:

```jsx
  const [editing, setEditing] = React.useState(false);
  const [lightboxSrc, setLightboxSrc] = React.useState(null);
```

- [ ] **Step 2: Add the mutation handlers** (inside `App`, after `submitRepairs`)

```jsx
  // Replace one finding in local state (keeps the view in sync without a refetch).
  const replaceFinding = (uid, fn) => setReport((prev) => ({
    ...prev,
    systems: prev.systems.map((s) => ({ ...s, findings: s.findings.map((f) => (f.uid === uid ? fn(f) : f)) })),
  }));

  const patchFinding = (uid, fields) => {
    fetch(`/api/reports/${encodeURIComponent(window.REPORT_NO)}/findings/${encodeURIComponent(uid)}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fields),
    })
      .then((r) => { if (!r.ok) throw new Error('Save failed'); return r.json(); })
      .then((updated) => replaceFinding(uid, () => updated))
      .catch((e) => setError(e.message));
  };

  const uploadPhoto = (uid, file) => {
    const fd = new FormData(); fd.append('file', file);
    fetch(`/api/reports/${encodeURIComponent(window.REPORT_NO)}/findings/${encodeURIComponent(uid)}/photos`, { method: 'POST', body: fd })
      .then((r) => { if (!r.ok) throw new Error('Upload failed'); return r.json(); })
      .then((photo) => replaceFinding(uid, (f) => ({ ...f, photos: [...(f.photos || []), photo] })))
      .catch((e) => setError(e.message));
  };

  const deletePhoto = (uid, photoId) => {
    fetch(`/api/reports/${encodeURIComponent(window.REPORT_NO)}/findings/${encodeURIComponent(uid)}/photos/${photoId}`, { method: 'DELETE' })
      .then((r) => { if (r.status !== 204) throw new Error('Delete failed'); })
      .then(() => replaceFinding(uid, (f) => ({ ...f, photos: (f.photos || []).filter((p) => p.id !== photoId) })))
      .catch((e) => setError(e.message));
  };
```

- [ ] **Step 3: Update the `TopBar`, `SystemSection`, and `Lightbox` usages in the returned JSX**

`TopBar`:

```jsx
        <TopBar onPrint={() => window.print()} repairCount={flagged.length} onRepairs={submitRepairs} editing={editing} onToggleEdit={() => setEditing((e) => !e)} />
```

`SystemSection` (inside the `visible.map`):

```jsx
                return <SystemSection key={s.id} system={sys} flagged={flagged} onFlag={toggleFlag} onPhoto={(url) => setLightboxSrc(url)} editing={editing} onUpdate={patchFinding} onUpload={uploadPhoto} onDeletePhoto={deletePhoto} />;
```

`Lightbox` (replace the existing line):

```jsx
      <Lightbox open={!!lightboxSrc} src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
```

- [ ] **Step 4: Manual browser verification**

Run: `make seed && make run`, open `http://127.0.0.1:5000/reports/TWS-2261`, then:
- Click **Edit report** → finding cards show inputs/textareas, a severity dropdown, an "Add photo" tile, and a "Save changes" button.
- Change a title and severity, click **Save changes** → "Saved" appears; reload the page → the change persists.
- Click **Add photo**, choose a JPG/PNG → a real thumbnail appears; reload → it persists; click the thumbnail → it opens full-size in the lightbox.
- Click a photo's **×** → it disappears; reload → still gone.
- Click **Done editing** → the card returns to the clean read-only deliverable view.
- Confirm `uploads/TWS-2261/<uid>/` contains the saved image and `data/reports.json` records its `/uploads/...` URL.

- [ ] **Step 5: Commit**

```bash
git add williams-report-app/static/kit/app.jsx
git commit -m "feat: wire edit mode, photo upload/delete, and image lightbox"
```

---

### Task 12: Ignore uploads, clean them in the Makefile, final check

**Files:**
- Modify: `williams-report-app/.gitignore`
- Modify: `williams-report-app/Makefile`

- [ ] **Step 1: Add `uploads/` to `.gitignore`**

Append:

```
uploads/
```

- [ ] **Step 2: Clear uploads in the Makefile `clean` and `seed` targets**

In the `clean` target, add after `rm -f data/reports.json`:

```makefile
	rm -rf uploads
```

In the `seed` target, add after `rm -f data/reports.json`:

```makefile
	rm -rf uploads
```

- [ ] **Step 3: Run the full suite**

Run: `make test`
Expected: PASS — all tests across `test_api.py`, `test_db.py`, `test_uploads.py`, `test_photos.py`, `test_edit.py`.

- [ ] **Step 4: Commit**

```bash
git add williams-report-app/.gitignore williams-report-app/Makefile
git commit -m "chore: ignore and clean the uploads directory"
```

---

## Self-review notes

- **Spec coverage:** uploads (Tasks 3–5, 7, 9, 11), editable notes — all text fields (Tasks 6, 9, 11), edit-mode toggle (Tasks 10, 11), filesystem storage + URL in doc (Tasks 3, 4), data-model migration (Task 1). All covered.
- **Type consistency:** photo object is `{id, url, caption}` everywhere; `db.find_finding` returns `(report, finding)`; `EDITABLE_FIELDS`/`VALID_SEVERITIES` defined in Task 2 and used in Task 6; `replaceFinding(uid, fn)` used by all three frontend handlers; `Lightbox(open, src, onClose)` matches its caller; `onPhoto(url)` matches `FindingCard` → `setLightboxSrc`.
- **No placeholders:** every code and test step contains complete code; the 1×1 PNG bytes are inlined.
