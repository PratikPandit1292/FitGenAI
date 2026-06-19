from flask import Blueprint, request
from services.calorie_service import calculate_calories

calorie_bp = Blueprint("calorie", __name__)

@calorie_bp.route("/calories", methods=["POST"])
def calories():

    data = request.get_json()
    print("CALORIE REQUEST:", data)

    user_id = data.get("user_id")
    age = data["age"]
    gender = data["gender"]
    height = data["height"]
    weight = data["weight"]
    activity_level = data["activity_level"]
    goal = data.get("goal", "maintain")

    result = calculate_calories(
    user_id,
    age,
    gender,
    height,
    weight,
    activity_level,
    goal
)

    return result