import pandas as pd


def build_meal(meal_df, target_calories):

    meal_df = meal_df.sample(frac=1).reset_index(drop=True)

    selected_foods = []
    total_calories = 0

    for _, row in meal_df.iterrows():

        if total_calories >= target_calories * 0.9:
            break

        selected_foods.append({
            "Food_Name": row["Food_Name"],
            "Serving_Size": row["Serving_Size"],
            "Calories": row["Calories"]
        })

        total_calories += row["Calories"]

    return selected_foods, round(total_calories)


def get_diet_recommendation(food_type, target_calories):

    df = pd.read_csv("dataset/nutrition_dataset.csv")

    # Veg users -> Veg only
    if food_type.lower() == "veg":

        filtered_df = df[
            df["Food_Type"].str.lower() == "veg"
        ]

    # NonVeg users -> Veg + NonVeg
    else:

        filtered_df = df[
            df["Food_Type"].str.lower().isin(
                ["veg", "nonveg"]
            )
        ]

    print("FOOD TYPE:", food_type)
    print("ROWS AFTER FILTER:", len(filtered_df))

    # Calorie distribution
    breakfast_target = target_calories * 0.25
    lunch_target = target_calories * 0.35
    dinner_target = target_calories * 0.30
    snack_target = target_calories * 0.10

    # Build meals
    breakfast, breakfast_actual = build_meal(
        filtered_df[
            filtered_df["Meal_Type"] == "Breakfast"
        ],
        breakfast_target
    )

    lunch, lunch_actual = build_meal(
        filtered_df[
            filtered_df["Meal_Type"] == "Lunch"
        ],
        lunch_target
    )

    dinner, dinner_actual = build_meal(
        filtered_df[
            filtered_df["Meal_Type"] == "Dinner"
        ],
        dinner_target
    )

    snack, snack_actual = build_meal(
        filtered_df[
            filtered_df["Meal_Type"] == "Snack"
        ],
        snack_target
    )

    total_actual = (
        breakfast_actual
        + lunch_actual
        + dinner_actual
        + snack_actual
    )

    return {

        "target_calories": round(target_calories),

        "total_actual_calories": total_actual,

        "breakfast_target": round(breakfast_target),
        "breakfast_actual": breakfast_actual,
        "breakfast": breakfast,

        "lunch_target": round(lunch_target),
        "lunch_actual": lunch_actual,
        "lunch": lunch,

        "dinner_target": round(dinner_target),
        "dinner_actual": dinner_actual,
        "dinner": dinner,

        "snack_target": round(snack_target),
        "snack_actual": snack_actual,
        "snack": snack
    }