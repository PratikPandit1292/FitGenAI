import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
import joblib

# Load dataset
df = pd.read_csv(
    "dataset/weight_prediction_dataset.csv"
)

# Convert Goal text into numbers
encoder = LabelEncoder()

df["Goal"] = encoder.fit_transform(
    df["Goal"]
)

# Features (Inputs)
X = df[
    [
        "Age",
        "Height",
        "Current_Weight",
        "Daily_Calories",
        "Goal"
    ]
]

# Target (Output)
y = df["Future_Weight"]

# Create Model
model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

# Train Model
model.fit(X, y)

# Save Model
joblib.dump(
    model,
    "ml_models/weight_predictor.pkl"
)

# Save Encoder
joblib.dump(
    encoder,
    "ml_models/goal_encoder.pkl"
)

print("Model Trained Successfully")