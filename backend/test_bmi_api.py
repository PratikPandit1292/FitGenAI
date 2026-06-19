import requests

response = requests.post(
    "http://127.0.0.1:5000/bmi",
    json={
        "height": 170,
        "weight": 65
    }
)

print(response.json())