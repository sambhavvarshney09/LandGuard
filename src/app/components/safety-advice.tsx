import { Shield, AlertTriangle, AlertCircle, CheckCircle } from "lucide-react";

interface SafetyAdviceProps {
  riskLevel: "low" | "medium" | "high";
}

export function SafetyAdvice({ riskLevel }: SafetyAdviceProps) {
  const advice = {
    low: {
      icon: CheckCircle,
      color: "emerald",
      title: "No Immediate Threat",
      message: "Current conditions indicate low landslide risk. Continue normal activities but stay informed of weather updates.",
      recommendations: [
        "Monitor weather forecasts regularly",
        "Keep emergency contact numbers handy",
        "Maintain drainage systems around property",
      ],
    },
    medium: {
      icon: AlertTriangle,
      color: "orange",
      title: "Stay Alert",
      message: "Moderate landslide risk detected. Exercise caution and prepare for potential evacuation if conditions worsen.",
      recommendations: [
        "Avoid steep slopes and unstable areas",
        "Prepare emergency supplies and evacuation kit",
        "Monitor official warnings and alerts",
        "Inform family members of evacuation routes",
      ],
    },
    high: {
      icon: AlertCircle,
      color: "red",
      title: "Prepare for Evacuation",
      message: "High landslide risk! Take immediate precautions and be ready to evacuate. Follow local emergency instructions.",
      recommendations: [
        "Evacuate if advised by authorities",
        "Move to higher ground immediately",
        "Avoid valleys and river channels",
        "Stay alert for unusual sounds or ground movement",
        "Contact emergency services: 1-800-LANDSLIDE",
      ],
    },
  };

  const config = advice[riskLevel];
  const Icon = config.icon;

  const colorClasses = {
    emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
    orange: "bg-orange-500/10 border-orange-500/30 text-orange-400",
    red: "bg-red-500/10 border-red-500/30 text-red-400",
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 h-full">
      <div className="flex items-center gap-3 mb-4">
        <Shield className="w-6 h-6 text-slate-400" />
        <h2 className="text-white text-xl font-semibold">Safety Advice</h2>
      </div>

      <div className={`${colorClasses[config.color as keyof typeof colorClasses]} rounded-xl p-4 border mb-4`}>
        <div className="flex items-center gap-3 mb-2">
          <Icon className="w-6 h-6" />
          <h3 className="font-semibold text-lg text-white">{config.title}</h3>
        </div>
        <p className="text-sm text-slate-300">{config.message}</p>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-3">Recommended Actions:</h4>
        <ul className="space-y-2">
          {config.recommendations.map((rec, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
