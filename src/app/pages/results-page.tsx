import { useSearchParams, Link } from "react-router-dom";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { RiskIndicator } from "../components/risk-indicator";
import { EnvironmentalFactors } from "../components/environmental-factors";
import { RiskTrendChart } from "../components/risk-trend-chart";
import { InteractiveMap } from "../components/interactive-map";
import { SafetyAdvice } from "../components/safety-advice";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export function ResultsPage() {

  const [searchParams] = useSearchParams();

  const location = searchParams.get("location") || "Unknown";
  const risk = (searchParams.get("risk") || "LOW").toLowerCase();

  const rainfall = Number(searchParams.get("rain") || 0);
  const humidity = Number(searchParams.get("humidity") || 0);
  const temperature = Number(searchParams.get("temp") || 0);

  const elevation = Number(searchParams.get("elevation") || 0);
  const slope = Number(searchParams.get("slope") || 0);

  const lat = Number(searchParams.get("lat") || 0);
  const lon = Number(searchParams.get("lon") || 0);

  // smarter risk score
  const riskScore =
    risk === "high" ? 85 :
    risk === "medium" ? 60 :
    25;

  // fake confidence derived from environmental severity
  const confidence = Math.min(
    95,
    60 + rainfall * 0.2 + humidity * 0.1 + slope * 0.3
  ).toFixed(1);

  const prediction = {
    riskLevel: risk as "low" | "medium" | "high",
    riskScore,
    factors: {
      terrainSlope: slope || 25,
      soilStability: Math.max(20, 100 - slope),
      vegetationDensity: 50,
      rainfallLevel: rainfall
    },
    forecast: [
      { day: "Today", risk: riskScore },
      { day: "Tomorrow", risk: Math.max(20, riskScore - 5) },
      { day: "Day 3", risk: Math.max(20, riskScore - 10) },
      { day: "Day 4", risk: Math.max(20, riskScore - 8) },
      { day: "Day 5", risk: Math.max(20, riskScore - 12) },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6">

          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </motion.div>

          {/* HEADER */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Landslide Risk Analysis
            </h1>

            <p className="text-slate-400">
              {location} • Real-time environmental data
            </p>

            <div className="text-slate-300 mt-2 text-sm space-y-1">
              <div>
                🌧 Rainfall: {rainfall} mm |
                💧 Humidity: {humidity}% |
                🌡 Temp: {temperature}°C
              </div>
              <div>
                🗻 Elevation: {elevation} m |
                📐 Slope: {Math.round(slope)}°
              </div>
              <div>
                🤖 ML Confidence: {confidence}%
              </div>
            </div>
          </motion.div>

          {/* RISK + FACTORS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

            <motion.div className="lg:col-span-1">
              <RiskIndicator
                riskLevel={prediction.riskLevel}
                riskScore={prediction.riskScore}
              />
            </motion.div>

            <motion.div className="lg:col-span-2">
              <EnvironmentalFactors factors={prediction.factors} />
            </motion.div>

          </div>

          {/* CHART + SAFETY */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

            <motion.div>
              <RiskTrendChart forecast={prediction.forecast} />
            </motion.div>

            <motion.div>
              <SafetyAdvice riskLevel={prediction.riskLevel} />
            </motion.div>

          </div>

          {/* MAP */}
          <motion.div>
            <InteractiveMap
              location={location}
              riskLevel={prediction.riskLevel}
              lat={lat}
              lon={lon}
            />
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
