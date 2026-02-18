import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { MapPin, Calendar, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export function HomePage() {

  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!location.trim()) {
      setError("Please enter a location");
      return;
    }

    try {
      setIsLoading(true);

      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city: location })
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();

      navigate(
        `/results?location=${encodeURIComponent(location)}&date=${date}&risk=${data.risk}&rainfall=${data.rainfall}&humidity=${data.humidity}&temperature=${data.temperature}`
      );

    } catch (err) {
      setError("Cannot connect to backend. Make sure Flask is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900">

      <Navbar />

      <section className="relative pt-24 pb-20">

        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              AI Landslide Prediction System
            </h1>

            <p className="text-slate-300">
              Enter a location to analyze landslide risk using real AI model
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto"
          >

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">

              <form onSubmit={handlePredict} className="space-y-6">

                <div>
                  <label className="flex items-center gap-2 text-white mb-2">
                    <MapPin className="w-5 h-5" />
                    Location / City
                  </label>

                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter city name..."
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-white mb-2">
                    <Calendar className="w-5 h-5" />
                    Date
                  </label>

                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                {error && (
                  <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-lg font-semibold text-lg transition disabled:opacity-50"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Predicting...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Predict Landslide Risk
                    </span>
                  )}
                </button>

              </form>

            </div>

          </motion.div>

        </div>

      </section>

      <Footer />

    </div>
  );
}
