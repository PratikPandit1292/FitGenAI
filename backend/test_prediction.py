import joblib
import pandas as pd

# Load model
model = joblib.load(
    "ml_models/weight_predictor.pkl"
)

# Load encoder
encoder = joblib.load(
    "ml_models/goal_encoder.pkl"
)

# Example user
goal = encoder.transform(["Lose"])[0]

sample = pd.DataFrame(
    [[22, 170, 80, 1800, goal]],
    columns=[
        "Age",
        "Height",
        "Current_Weight",
        "Daily_Calories",
        "Goal"
    ]
)

prediction = model.predict(sample)

print(
    "Predicted Future Weight:",
    round(prediction[0], 2),
    "kg"
)