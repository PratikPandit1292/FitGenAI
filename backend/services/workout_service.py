import pandas as pd


def get_workout_recommendation(goal, workout_type):

    df = pd.read_csv("dataset/workout_dataset_corrected.csv")

    df = df[
        (df["Goal"].str.lower() == goal.lower()) &
        (df["Workout_Type"].str.lower() == workout_type.lower())
    ]

    if goal.lower() == "gain":

        split = {
            "Monday - Chest + Triceps": ["Chest", "Triceps"],
            "Tuesday - Back + Biceps": ["Back", "Biceps"],
            "Wednesday - Shoulders": ["Shoulders"],
            "Thursday - Legs": ["Legs"],
            "Friday - Core + Arms": ["Core", "Biceps", "Triceps"]
        }

    elif goal.lower() == "lose":

        split = {
            "Monday - Cardio": ["Cardio"],
            "Tuesday - Full Body": ["Full Body"],
            "Wednesday - Core": ["Core"],
            "Thursday - Cardio + Legs": ["Cardio", "Legs"],
            "Friday - Fat Burn Circuit": ["Cardio", "Full Body"]
        }

    else:

        split = {
            "Monday - Upper Body": ["Chest", "Back"],
            "Tuesday - Lower Body": ["Legs"],
            "Wednesday - Cardio": ["Cardio"],
            "Thursday - Shoulders + Arms": ["Shoulders", "Biceps", "Triceps"],
            "Friday - Full Body": ["Full Body"]
        }

    result = {}

    for day, muscles in split.items():

        day_df = df[
            df["Muscle_Group"].isin(muscles)
        ]

        if len(day_df) > 5:
            day_df = day_df.sample(5)

        result[day] = day_df.fillna("").to_dict("records")

    return result