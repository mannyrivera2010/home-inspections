"""Test fixtures: point the TinyDB store at a temp file and seed it."""

import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import db  # noqa: E402
import app as app_module  # noqa: E402


@pytest.fixture()
def client(tmp_path):
    db.init(str(tmp_path / "reports.json"))  # fresh, seeded store per test
    app_module.app.config.update(TESTING=True)
    with app_module.app.test_client() as c:
        yield c
