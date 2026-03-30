import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { inventory } from "../../utils/constants";
import { fmtShort } from "../../utils/helpers";

export default function OmborPage({ dark }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = inventory.filter(p => {
    const q = search.toLowerCase();
    const match = p.model.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    if (filter === "low") return match && p.stock <= 2;
    if (filter === "out") return match && p.stock === 0;
    return match;
  });

  const condColor = {
    "A+": "text-emerald-400 bg-emerald-500/15",
    "A": "text-cyan-400 bg-cyan-500/15",
    "B+": "text-amber-400 bg-amber-500/15",
    "B": "text-orange-400 bg-orange-500/15"
  };

  const stockColor = (s) =>
    s === 0
      ? "text-rose-400 bg-rose-500/15"
      : s <= 2
      ? "text-amber-400 bg-amber-500/15"
      : "text-emerald-400 bg-emerald-500/15";

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className={`flex items-center gap-2 flex-1 rounded-xl px-4 py-2.5 border ${
          dark ? "bg-white/4 border-white/8 text-white" : "bg-white border-gray-200 text-gray-800"
        }`}>
          <Search size={15} className={dark ? "text-white/30" : "text-gray-400"} />
          <input
            className="bg-transparent flex-1 text-sm outline-none placeholder:text-gray-500"
            placeholder="Model yoki brand qidiring..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {[
            ["all", "Hammasi"],
            ["low", "Kam qolgan"],
            ["out", "Tugagan"]
          ].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                filter === v
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                  : dark
                  ? "bg-white/4 text-white/50 hover:bg-white/8"
                  : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Grid – исправленная анимация */}
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, delay: i * 0.02 }}
              whileHover={{ y: -5 }}
              className={`rounded-2xl p-4 cursor-pointer transition-all ${
                dark
                  ? "bg-white/4 backdrop-blur-xl border border-white/8"
                  : "bg-white border border-gray-100 shadow-md"
              }`}
              style={{
                boxShadow: dark
                  ? "0 10px 20px rgba(99,102,241,0.1)"
                  : "0 10px 20px rgba(0,0,0,0.05)"
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-4xl">{p.img}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold ${condColor[p.condition]}`}
                >
                  {p.condition}
                </span>
              </div>
              <div className={`font-black text-sm mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>
                {p.model}
              </div>
              <div className={`text-xs mb-3 ${dark ? "text-white/40" : "text-gray-400"}`}>
                {p.storage} · {p.color}
              </div>

              <div className="space-y-1.5 mb-3">
                <div className="flex justify-between text-xs">
                  <span className={dark ? "text-white/40" : "text-gray-400"}>Sotib olindi</span>
                  <span className={`font-semibold ${dark ? "text-white/70" : "text-gray-600"}`}>
                    {fmtShort(p.buyPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className={dark ? "text-white/40" : "text-gray-400"}>Sotuv narxi</span>
                  <span className="font-black text-indigo-400">{fmtShort(p.sellPrice)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className={dark ? "text-white/40" : "text-gray-400"}>Foyda</span>
                  <span className="font-bold text-emerald-400">
                    +{fmtShort(p.sellPrice - p.buyPrice)}
                  </span>
                </div>
              </div>

              {/* Stock bar */}
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className={dark ? "text-white/40" : "text-gray-400"}>Qoldiq</span>
                <span className={`font-black px-2 py-0.5 rounded-full ${stockColor(p.stock)}`}>
                  {p.stock} ta
                </span>
              </div>
              <div className={`h-1.5 rounded-full overflow-hidden ${dark ? "bg-white/8" : "bg-gray-100"}`}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((p.stock / 10) * 100, 100)}%` }}
                  transition={{ delay: 0.2 + i * 0.01, duration: 0.4 }}
                  className={`h-full rounded-full ${
                    p.stock === 0
                      ? "bg-rose-500"
                      : p.stock <= 2
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}