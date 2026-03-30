import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
import AnimatedNumber from "../../components/common/AnimatedNumber";
import { recentSales } from "../../utils/constants";
import { fmt, fmtShort } from "../../utils/helpers";

export default function SotilganPage({ dark }) {
  const statusMeta = {
    completed: { icon: CheckCircle2, label: "Tugallandi", cls: "text-emerald-400 bg-emerald-500/15" },
    pending: { icon: Clock, label: "Kutilmoqda", cls: "text-amber-400 bg-amber-500/15" },
    returned: { icon: AlertCircle, label: "Qaytarildi", cls: "text-rose-400 bg-rose-500/15" },
  };

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Jami sotuv", val: recentSales.length, color: "text-indigo-400" },
          { label: "Muvaffaqiyatli", val: recentSales.filter(s => s.status === "completed").length, color: "text-emerald-400" },
          { label: "Jami foyda", val: fmt(recentSales.reduce((a, s) => a + s.profit, 0)), color: "text-cyan-400", str: true },
        ].map((s, i) => (
          <motion.div
            key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className={`rounded-2xl p-4 text-center ${dark ? "bg-white/4 border border-white/8" : "bg-white border border-gray-100 shadow-md"}`}
          >
            <div className={`text-xl font-black ${s.color}`}>{s.str ? s.val : <AnimatedNumber value={s.val} />}</div>
            <div className={`text-xs mt-1 ${dark ? "text-white/40" : "text-gray-400"}`}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className={`rounded-2xl overflow-hidden ${dark ? "bg-white/4 border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}
      >
        <div className={`px-5 py-4 border-b ${dark ? "border-white/6" : "border-gray-100"}`}>
          <h3 className={`font-black text-base ${dark ? "text-white" : "text-gray-900"}`}>So'nggi cheklar</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`text-xs ${dark ? "text-white/30 bg-white/2" : "text-gray-400 bg-gray-50"}`}>
                {["Chek ID", "Model", "Xaridor", "Narx", "Foyda", "Vaqt", "Holat"].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentSales.map((s, i) => {
                const meta = statusMeta[s.status];
                const Icon = meta.icon;
                return (
                  <motion.tr
                    key={s.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.05 }}
                    className={`border-t transition-colors ${dark ? "border-white/4 hover:bg-white/3" : "border-gray-50 hover:bg-gray-50"}`}
                  >
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-mono font-bold ${dark ? "text-indigo-400" : "text-indigo-600"}`}>{s.id}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold ${dark ? "text-white" : "text-gray-800"}`}>{s.model.split(" ").slice(0, 3).join(" ")}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs ${dark ? "text-white/60" : "text-gray-600"}`}>{s.buyer}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-bold ${dark ? "text-white" : "text-gray-800"}`}>{fmtShort(s.price)}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-black ${s.profit > 0 ? "text-emerald-400" : "text-rose-400"}`}>
                        {s.profit > 0 ? "+" : ""}{fmtShort(s.profit)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs ${dark ? "text-white/30" : "text-gray-400"}`}>{s.date}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${meta.cls}`}>
                        <Icon size={11} /> {meta.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}