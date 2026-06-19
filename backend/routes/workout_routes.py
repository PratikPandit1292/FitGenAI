from flask import Blueprint, request, jsonify
from services.workout_service import get_workout_recommendation

workout_bp = Blueprint("workout", __name__)

@workout_bp.route("/workout", methods=["POST"])
def workout():

    data = request.get_json()

    goal = data["goal"]
    workout_type = data["workout_type"]

    result = get_workout_recommendation(
        goal,
        workout_type
    )

    return jsonify(result)