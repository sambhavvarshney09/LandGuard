import { Mountain, Droplets, Trees, Layers } from "lucide-react";
import { motion } from "motion/react";

interface EnvironmentalFactorsProps {
  factors: {
    terrainSlope: number;
    soilStability: number;
    vegetationDensity: number;
    rainfallLevel: number;
  };
}

export function EnvironmentalFactors({ factors }: EnvironmentalFactorsProps) {
  const factorCards = [
    {
      icon: Mountain,
      label: "Terrain Slope",
      value: factors.terrainSlope,
      unit: "°",
      color: "blue",
      description: "Angle of inclination",
    },
    {
      icon: Layers,
      label: "Soil Stability",
      value: factors.soilStability,
      unit: "%",
      color: "amber",
      description: "Ground cohesion index",
    },
    {
      icon: Trees,
      label: "Vegetation Density",
      value: factors.vegetationDensity,
      unit: "%",
      color: "emerald",
      description: "Ground cover protection",
    },
    {
      icon: Droplets,
      label: "Rainfall Level",
      value: factors.rainfallLevel,
      unit: "mm",
      color: "cyan",
      description: "Recent precipitation",
    },
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
      <h2 className="text-white text-xl font-semibold mb-6">
        Environmental Factors
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {factorCards.map((factor, index) => {
          const Icon = factor.icon;

          const colorClasses = {
            blue: "bg-blue-500/10 border-blue-500/30 text-blue-400",
            amber: "bg-amber-500/10 border-amber-500/30 text-amber-400",
            emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
            cyan: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400",
          };

          return (
            <motion.div
              key={factor.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`${
                colorClasses[factor.color as keyof typeof colorClasses]
              } rounded-xl p-4 border`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <div>
                    <div className="font-semibold">{factor.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {factor.description}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">
                  {factor.value}
                </span>
                <span className="text-sm text-slate-400">
                  {factor.unit}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
