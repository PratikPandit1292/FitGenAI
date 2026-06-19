import joblib
import pandas as pd

model = joblib.load(
    "ml_models/weight_predictor.pkl"
)

encoder = joblib.load(
    "ml_models/goal_encoder.pkl"
)
print("ENCODER CLASSES:", encoder.classes_)


def predict_weight(
    age,
    height,
    current_weight,
    daily_calories,
    goal
):
    goal = goal.capitalize()
    goal_encoded = encoder.transform(
        [goal]
    )[0]

    sample = pd.DataFrame(
        [[
            age,
            height,
            current_weight,
            daily_calories,
            goal_encoded
        ]],
        columns=[
            "Age",
            "Height",
            "Current_Weight",
            "Daily_Calories",
            "Goal"
        ]
    )

    prediction = model.predict(sample)

    return round(
        prediction[0],
        2
    )