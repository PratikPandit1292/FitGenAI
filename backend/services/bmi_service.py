def calculate_bmi(height_cm, weight_kg):

    height_m = height_cm / 100

    bmi = weight_kg / (height_m * height_m)

    bmi = round(bmi, 2)

    if bmi < 18.5:
        category = "Underweight"
        suggested_goal = "gain"

    elif bmi < 25:
        category = "Normal Weight"
        suggested_goal = "maintain"

    elif bmi < 30:
        category = "Overweight"
        suggested_goal = "lose"

    else:
        category = "Obese"
        suggested_goal = "lose"

    return {
        "bmi": bmi,
        "category": category,
        "suggested_goal": suggested_goal
    }