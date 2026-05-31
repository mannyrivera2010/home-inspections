"""API + page-route tests for the report viewer."""


def test_seed_photos_are_lists(client):
    report = client.get("/api/reports/TWS-2261").get_json()
    for system in report["systems"]:
        for finding in system["findings"]:
            assert isinstance(finding["photos"], list)


def test_list_reports_returns_seeded(client):
    resp = client.get("/api/reports")
    assert resp.status_code == 200
    nos = {r["reportNo"] for r in resp.get_json()}
    assert {"TWS-2261", "TWS-2278"} <= nos


def test_report_detail_full_nested_shape(client):
    report = client.get("/api/reports/TWS-2261").get_json()
    assert report["address"] == "412 Cedar Hollow Rd"
    assert len(report["systems"]) == 8
    finding = report["systems"][0]["findings"][0]
    for key in ("severity", "title", "narrative", "recommendation"):
        assert key in finding


def test_unknown_report_404(client):
    resp = client.get("/api/reports/NOPE-0000")
    assert resp.status_code == 404
    assert "error" in resp.get_json()


def test_repair_request_persists_and_is_retrievable(client):
    post = client.post(
        "/api/reports/TWS-2261/repair-request",
        json={"findingUids": ["r2", "e1"]},
    )
    assert post.status_code == 201
    saved = post.get_json()
    assert saved["findingUids"] == ["r2", "e1"]
    assert "id" in saved

    listed = client.get("/api/reports/TWS-2261/repair-requests").get_json()
    assert len(listed) == 1
    assert listed[0]["findingUids"] == ["r2", "e1"]


def test_repair_request_empty_body_400(client):
    resp = client.post("/api/reports/TWS-2261/repair-request", json={"findingUids": []})
    assert resp.status_code == 400
    assert "error" in resp.get_json()


def test_repair_request_unknown_report_404(client):
    resp = client.post("/api/reports/NOPE-0000/repair-request", json={"findingUids": ["x"]})
    assert resp.status_code == 404


def test_index_page_renders(client):
    resp = client.get("/")
    assert resp.status_code == 200
    assert b"The Williams Standard" in resp.data
    assert b"412 Cedar Hollow Rd" in resp.data


def test_report_page_renders_with_injected_number(client):
    resp = client.get("/reports/TWS-2261")
    assert resp.status_code == 200
    assert b'window.REPORT_NO = "TWS-2261"' in resp.data


def test_report_page_unknown_404(client):
    resp = client.get("/reports/NOPE-0000")
    assert resp.status_code == 404
