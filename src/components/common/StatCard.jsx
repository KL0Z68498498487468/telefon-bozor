import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

export default function StatCard({ icon: Icon, label, value, sub, trend, trendVal, color, dark, delay = 0 }) {
  const isUp = trend === "up";
  const gradients = {
    indigo: dark ? "from-indigo-900/60 to-indigo-800/30" : "from-indigo-50 to-white",
    cyan: dark ? "from-cyan-900/60 to-cyan-800/30" : "from-cyan-50 to-white",
    amber: dark ? "from-amber-900/60 to-amber-800/30" : "from-amber-50 to-white",
    emerald: dark ? "from-emerald-900/60 to-emerald-800/30" : "from-emerald-50 to-white",
  };
  const iconBg = { indigo: "bg-indigo-500/20 text-indigo-400", cyan: "bg-cyan-500/20 text-cyan-400", amber: "bg-amber-500/20 text-amber-400", emerald: "bg-emerald-500/20 text-emerald-400" };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`rounded-2xl p-5 bg-gradient-to-br ${gradients[color]} border ${dark ? "border-white/10 backdrop-blur-xl" : "border-gray-100"} shadow-lg cursor-default`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${iconBg[color]}`}>
          <Icon size={20} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isUp ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"}`}>
          {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trendVal}%
        </span>
      </div>
      <div className={`text-2xl font-black mb-1 ${dark ? "text-white" : "text-gray-900"}`}>
        <AnimatedNumber value={value} />
      </div>
      <div className={`text-sm font-semibold ${dark ? "text-white/60" : "text-gray-500"}`}>{label}</div>
      {sub && <div className={`text-xs mt-1 ${dark ? "text-white/40" : "text-gray-400"}`}>{sub}</div>}
    </motion.div>
  );
}