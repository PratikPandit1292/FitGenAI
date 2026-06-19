import requests

response = requests.post(
    "http://127.0.0.1:5000/workout",
    json={
        "goal": "lose"
    }
)

print(response.json())