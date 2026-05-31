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
