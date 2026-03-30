import { motion } from "framer-motion";
import { Star, Zap, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import CustomTooltip from "../../components/common/CustomTooltip";
import { topSelling } from "../../utils/constants";
import { fmtShort } from "../../utils/helpers";

export default function TopSotuvPage({ dark }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Ranking list */}
        <div className={`rounded-2xl p-5 ${dark ? "bg-white/4 border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}>
          <div className="flex items-center gap-2 mb-5">
            <Star size={16} className="text-amber-400" />
            <h3 className={`font-black text-base ${dark ? "text-white" : "text-gray-900"}`}>Top modellar</h3>
          </div>
          <div className="space-y-4">
            {topSelling.map((item, i) => (
              <motion.div
                key={item.model}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, type: "spring" }}
                className={`p-4 rounded-xl ${dark ? "bg-white/4" : "bg-gray-50"}`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0
                      ${i === 0 ? "bg-amber-500/20 text-amber-400" : i === 1 ? "bg-gray-400/20 text-gray-400" : i === 2 ? "bg-orange-500/20 text-orange-400" : dark ? "bg-white/8 text-white/40" : "bg-gray-200 text-gray-500"}`}>
                      {i + 1}
                    </div>
                    <div>
                      <div className={`text-sm font-black ${dark ? "text-white" : "text-gray-900"}`}>{item.model.split(" ").slice(0, 3).join(" ")}</div>
                      <div className={`text-xs ${dark ? "text-white/40" : "text-gray-400"}`}>{item.brand}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-black ${dark ? "text-white" : "text-gray-900"}`}>{item.sold} ta</div>
                    <div className={`flex items-center gap-1 text-xs justify-end font-semibold ${item.growth >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      {item.growth >= 0 ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                      {Math.abs(item.growth)}%
                    </div>
                  </div>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${dark ? "bg-white/8" : "bg-gray-200"}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.sold / item.maxSold) * 100}%` }}
                    transition={{ delay: 0.3 + i * 0.07, duration: 0.8, type: "spring" }}
                    className={`h-full rounded-full ${i === 0 ? "bg-gradient-to-r from-amber-500 to-orange-500" : i === 1 ? "bg-gradient-to-r from-indigo-500 to-cyan-500" : "bg-gradient-to-r from-cyan-500 to-emerald-500"}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Revenue chart */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className={`rounded-2xl p-5 ${dark ? "bg-white/4 border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}
          >
            <div className="flex items-center gap-2 mb-4">
              <Zap size={16} className="text-cyan-400" />
              <h3 className={`font-black text-base ${dark ? "text-white" : "text-gray-900"}`}>Daromad reytingi</h3>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={topSelling} layout="vertical" barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#1f2937" : "#f3f4f6"} horizontal={false} />
                <XAxis type="number" tickFormatter={fmtShort} tick={{ fill: dark ? "#6b7280" : "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="model" tick={{ fill: dark ? "#6b7280" : "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false}
                  tickFormatter={(v) => v.split(" ").slice(0, 2).join(" ")} width={80} />
                <Tooltip content={<CustomTooltip dark={dark} />} />
                <Bar dataKey="revenue" name="Daromad" fill="#6366f1" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Brand leaders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className={`rounded-2xl p-5 ${dark ? "bg-white/4 border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}
          >
            <h3 className={`font-black text-base mb-4 ${dark ? "text-white" : "text-gray-900"}`}>Brand liderlari</h3>
            <div className="space-y-3">
              {[{ name: "Apple", pct: 67, color: "#6366f1" }, { name: "Samsung", pct: 49, color: "#22d3ee" }, { name: "Xiaomi", pct: 37, color: "#f59e0b" }].map((b, i) => (
                <div key={b.name}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className={`font-bold ${dark ? "text-white/70" : "text-gray-700"}`}>{b.name}</span>
                    <span className="font-black" style={{ color: b.color }}>{b.pct}%</span>
                  </div>
                  <div className={`h-2 rounded-full overflow-hidden ${dark ? "bg-white/8" : "bg-gray-100"}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${b.pct}%` }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.8, type: "spring" }}
                      className="h-full rounded-full"
                      style={{ background: b.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}