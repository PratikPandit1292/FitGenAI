import requests

response = requests.post(
    "http://127.0.0.1:5000/calories",
    json={
        "age": 22,
        "gender": "female",
        "height": 165,
        "weight": 68,
        "activity_level": "moderate",
        "goal": "lose"
    }
)

print(response.json())