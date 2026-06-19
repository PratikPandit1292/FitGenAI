import pandas as pd

df = pd.read_csv("dataset/nutrition_dataset.csv")

print(df.head())

print("\nMeal Types:")
print(df["Meal_Type"].unique())

print("\nFood Types:")
print(df["Food_Type"].unique())