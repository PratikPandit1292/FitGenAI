from flask import Blueprint, request
from services.prediction_service import predict_weight

prediction_bp = Blueprint(
    "prediction",
    __name__
)

@prediction_bp.route(
    "/predict-weight",
    methods=["POST"]
)
def predict():

    data = request.get_json()

    result = predict_weight(
        age=data["age"],
        height=data["height"],
        current_weight=data["current_weight"],
        daily_calories=data["daily_calories"],
        goal=data["goal"]
    )

    return {
        "predicted_weight": result
    }