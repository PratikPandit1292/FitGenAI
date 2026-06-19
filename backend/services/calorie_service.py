from services.profile_service import save_profile
def calculate_calories(
    user_id,
    age,
    gender,
    height,
    weight,
    activity_level,
    goal
):

    # BMR Calculation
    if gender.lower() == "male":
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5
    else:
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161

    # Activity Factors
    activity_factors = {
        "sedentary": 1.2,
        "light": 1.375,
        "moderate": 1.55,
        "active": 1.725,
        "very_active": 1.9
    }

    maintenance_calories = (
        bmr * activity_factors.get(activity_level, 1.2)
    )

    # Goal Adjustment
    if goal == "lose":
        target_calories = maintenance_calories - 500

    elif goal == "gain":
        target_calories = maintenance_calories + 300

    else:
        target_calories = maintenance_calories

    save_profile(
        user_id,
        age,
        gender,
        height,
        weight,
        activity_level,
        goal,
        round(target_calories, 2)
    )

    return {
        "bmr": round(bmr, 2),
        "maintenance_calories": round(
            maintenance_calories,
            2
        ),
        "target_calories": round(
            target_calories,
            2
        ),
        "goal": goal
    }