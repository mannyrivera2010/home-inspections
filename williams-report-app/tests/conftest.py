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
