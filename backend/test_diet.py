from services.recommendation_service import get_diet_recommendation

result = get_diet_recommendation(
    "Veg",
    1700
)

print(result)