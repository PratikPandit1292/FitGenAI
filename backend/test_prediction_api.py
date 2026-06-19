import requests

response = requests.post(
    "http://127.0.0.1:5000/predict-weight",
    json={
        "age": 22,
        "height": 170,
        "current_weight": 80,
        "daily_calories": 1800,
        "goal": "Lose"
    }
)

print(response.json())