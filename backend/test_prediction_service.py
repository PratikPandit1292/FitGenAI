from services.prediction_service import predict_weight

result = predict_weight(
    age=22,
    height=170,
    current_weight=80,
    daily_calories=1800,
    goal="Lose"
)

print(result)