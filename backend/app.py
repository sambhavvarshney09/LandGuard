from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import requests

app = Flask(__name__)
CORS(app)

# load trained ML model
model = joblib.load("landslide_model.pkl")

# 🔑 your OpenWeather key
API_KEY = "18b4a55451f7b1ac48646c095365d565"


@app.route("/")
def home():
    return "LandGuard API running"


@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()
    city = data.get("city")

    # default values (fallback)
    rainfall = 20
    humidity = 60
    temp = 25
    lat = None
    lon = None
    elevation = 400
    slope = 25
    vegetation = 50

    # ⭐ WEATHER + COORDINATES
    if API_KEY:
        try:
            url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
            weather = requests.get(url).json()

            print("FULL WEATHER RESPONSE:", weather)

            if weather.get("cod") != 200:
                return jsonify({"error": "City not found"}), 400

            rainfall = weather.get("rain", {}).get("1h", 0)
            humidity = weather["main"]["humidity"]
            temp = weather["main"]["temp"]

            lat = weather["coord"]["lat"]
            lon = weather["coord"]["lon"]

            print("Weather:", rainfall, humidity, temp)
            print("Coordinates:", lat, lon)

            # ⭐ REAL ELEVATION API
            try:
                elev_url = f"https://api.open-elevation.com/api/v1/lookup?locations={lat},{lon}"
                elev_data = requests.get(elev_url).json()
                elevation = elev_data["results"][0]["elevation"]

                print("Elevation:", elevation)

                # simple slope approximation
                slope = min(45, max(5, elevation / 100))

            except Exception as e:
                print("Elevation API ERROR:", e)

        except Exception as e:
            print("Weather API ERROR:", e)
            return jsonify({"error": "Weather API failed"}), 500

    # ⭐ ML prediction
    features = np.array([[rainfall, humidity, slope, elevation, vegetation]])
    prediction = model.predict(features)[0]

    risk = "HIGH" if prediction == 1 else "LOW"

    return jsonify({
        "city": city,
        "rainfall": rainfall,
        "humidity": humidity,
        "temperature": temp,
        "risk": risk,
        "lat": lat,
        "lon": lon,
        "elevation": elevation,
        "slope": slope
    })


if __name__ == "__main__":
   app.run(host="0.0.0.0", port=5000, debug=True)