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
