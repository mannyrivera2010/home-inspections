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
