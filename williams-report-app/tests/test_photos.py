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
