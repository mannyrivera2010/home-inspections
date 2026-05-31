"""The Williams Standard — Report Viewer.

A Flask app that serves the React report-viewer kit and a JSON API backed by
a TinyDB document store. Routes map requests to ``db`` helpers and handle
404/400; all storage lives in ``db.py``.
"""

from flask import Flask, abort, jsonify, render_template, request

import db

app = Flask(__name__)

# Open and seed the document store at startup.
db.init()


# ---- Page routes -----------------------------------------------------------

@app.route("/")
def index():
    """Landing page listing every report in the store."""
    return render_template("index.html", reports=db.list_reports())


@app.route("/reports/<report_no>")
def report_page(report_no):
    """React viewer shell for one report; 404 if the report is unknown."""
    report = db.get_report(report_no)
    if report is None:
        abort(404)
    return render_template("report.html", report_no=report_no)


# ---- JSON API --------------------------------------------------------------

@app.route("/api/reports")
def api_reports():
    return jsonify(db.list_reports())


@app.route("/api/reports/<report_no>")
def api_report(report_no):
    report = db.get_report(report_no)
    if report is None:
        abort(404, description="Report not found")
    return jsonify(report)


@app.route("/api/reports/<report_no>/repair-request", methods=["POST"])
def api_create_repair_request(report_no):
    if db.get_report(report_no) is None:
        abort(404, description="Report not found")
    body = request.get_json(silent=True) or {}
    finding_uids = body.get("findingUids")
    if not isinstance(finding_uids, list) or not finding_uids:
        abort(400, description="findingUids must be a non-empty list")
    record = db.add_repair_request(report_no, finding_uids)
    return jsonify(record), 201


@app.route("/api/reports/<report_no>/repair-requests")
def api_list_repair_requests(report_no):
    if db.get_report(report_no) is None:
        abort(404, description="Report not found")
    return jsonify(db.list_repair_requests(report_no))


# ---- Error handlers (JSON for API, branded page otherwise) -----------------

@app.errorhandler(404)
def handle_404(err):
    if request.path.startswith("/api/"):
        return jsonify(error=getattr(err, "description", "Not found")), 404
    return render_template("not_found.html"), 404


@app.errorhandler(400)
def handle_400(err):
    return jsonify(error=getattr(err, "description", "Bad request")), 400


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
