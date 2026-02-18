import pandas as pd
import numpy as np

# Load NASA dataset
df = pd.read_csv("data/landslide.csv")

print("Original columns:", df.columns)

# ---- CREATE FEATURES ----

# rainfall proxy from trigger text
df["rainfall"] = (
    df["landslide_trigger"]
    .astype(str)
    .str.contains("rain", case=False, na=False)
    .astype(int) * 80 + 10
)

# slope proxy from category text
df["slope"] = (
    df["landslide_category"]
    .astype(str)
    .str.contains("mud|debris", case=False, na=False)
    .astype(int) * 25 + 15
)

# vegetation proxy from location description
df["vegetation"] = (
    df["location_description"]
    .astype(str)
    .str.contains("forest|hill|mountain", case=False, na=False)
    .astype(int) * 70 + 30
)

# humidity random realistic values
np.random.seed(42)
df["humidity"] = np.random.randint(40,95,len(df))

# elevation proxy from latitude
df["elevation"] = abs(df["latitude"])*20 + 100

# target variable (landslide event = 1)
df["landslide"] = 1

# keep only ML columns
ml_df = df[["rainfall","humidity","slope","elevation","vegetation","landslide"]]

ml_df = ml_df.dropna()

# save processed dataset
ml_df.to_csv("data/processed_landslide.csv", index=False)

print("Processed dataset saved as data/processed_landslide.csv")
print(ml_df.head())
