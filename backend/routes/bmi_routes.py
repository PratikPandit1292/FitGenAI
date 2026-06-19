from flask import Blueprint, request
from services.bmi_service import calculate_bmi

bmi_bp = Blueprint("bmi", __name__)

@bmi_bp.route("/bmi", methods=["POST"])
def bmi():
    data = request.get_json()

    height = data["height"]
    weight = data["weight"]

    bmi_value = calculate_bmi(height, weight)

    return {
        "bmi": bmi_value
    }