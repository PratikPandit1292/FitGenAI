import requests

response = requests.post(
    "http://127.0.0.1:5000/diet",
    json={
        "food_type": "Veg"
    }
)

print(response.json())