from flask import Blueprint, request, jsonify
from services.recommendation_service import get_diet_recommendation

diet_bp = Blueprint("diet", __name__)

@diet_bp.route("/diet", methods=["POST"])
def diet():

    data = request.get_json()

    food_type = data["food_type"]
    target_calories = data.get("target_calories", 2000)

    result = get_diet_recommendation(food_type, target_calories)

    return jsonify(result)