from flask import Blueprint, send_file
from io import BytesIO

from services.report_service import generate_report

report_bp = Blueprint("report", __name__)


@report_bp.route(
    "/download-report/<int:user_id>",
    methods=["GET"]
)
def download_report(user_id):

    pdf = generate_report(user_id)

    return send_file(
        BytesIO(pdf),
        mimetype="application/pdf",
        as_attachment=True,
        download_name="FitGenAI_Report.pdf"
    )