import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

interface RiskIndicatorProps {
  riskLevel: "low" | "medium" | "high";
  riskScore: number;
}

export function RiskIndicator({ riskLevel, riskScore }: RiskIndicatorProps) {
  const config = {
    low: {
      color: "emerald",
      bgGradient: "from-emerald-500/20 to-green-500/20",
      borderColor: "border-emerald-500/50",
      textColor: "text-emerald-400",
      icon: CheckCircle,
      label: "LOW RISK",
    },
    medium: {
      color: "orange",
      bgGradient: "from-orange-500/20 to-amber-500/20",
      borderColor: "border-orange-500/50",
      textColor: "text-orange-400",
      icon: AlertTriangle,
      label: "MEDIUM RISK",
    },
    high: {
      color: "red",
      bgGradient: "from-red-500/20 to-rose-500/20",
      borderColor: "border-red-500/50",
      textColor: "text-red-400",
      icon: AlertCircle,
      label: "HIGH RISK",
    },
  };

  const { bgGradient, borderColor, textColor, icon: Icon, label } = config[riskLevel];

  return (
    <div className={`bg-gradient-to-br ${bgGradient} backdrop-blur-sm rounded-2xl p-8 border ${borderColor} h-full`}>
      <div className="flex flex-col items-center justify-center h-full text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
        >
          <Icon className={`w-20 h-20 ${textColor} mb-4`} />
        </motion.div>

        <h2 className="text-white text-2xl font-semibold mb-2">Risk Assessment</h2>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`text-5xl font-bold ${textColor} mb-2`}
        >
          {label}
        </motion.div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-slate-400">Risk Score:</span>
          <span className={`text-3xl font-bold ${textColor}`}>{riskScore}</span>
          <span className="text-slate-400">/100</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${riskScore}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`h-full bg-gradient-to-r ${
              riskLevel === "low" 
                ? "from-emerald-500 to-green-500" 
                : riskLevel === "medium" 
                ? "from-orange-500 to-amber-500" 
                : "from-red-500 to-rose-500"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
