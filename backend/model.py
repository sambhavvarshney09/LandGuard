import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib

# load processed dataset
df = pd.read_csv("data/processed_landslide.csv")

print("Dataset size:", df.shape)

# features + target
X = df.drop("landslide", axis=1)
y = df["landslide"]

# split train/test
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# train model
model = RandomForestClassifier(
    n_estimators=300,
    max_depth=10,
    random_state=42
)

model.fit(X_train, y_train)

# evaluate
pred = model.predict(X_test)
acc = accuracy_score(y_test, pred)

print("Model accuracy:", acc)

# save model
joblib.dump(model, "landslide_model.pkl")

print("Model saved as landslide_model.pkl")
