import { motion } from "framer-motion";
import {
  DollarSign, ShoppingBag, Package, Users
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import StatCard from "../../components/common/StatCard";
import CustomTooltip from "../../components/common/CustomTooltip";
import { salesData, weeklyData, pieData, recentSales } from "../../utils/constants";
import { fmtShort } from "../../utils/helpers";

export default function DashboardPage({ dark }) {
  const axisColor = dark ? "#4b5563" : "#e5e7eb";
  const textColor = dark ? "#9ca3af" : "#6b7280";
  const gridColor = dark ? "#1f2937" : "#f3f4f6";

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Oylik daromad" value={9100000} sub="Iyul 2025" trend="up" trendVal={12} color="indigo" dark={dark} delay={0} />
        <StatCard icon={ShoppingBag} label="Sotilgan soni" value={84} sub="Bu oy" trend="up" trendVal={8} color="cyan" dark={dark} delay={0.05} />
        <StatCard icon={Package} label="Ombordagi" value={37} sub="Jami mahsulot" trend="down" trendVal={3} color="amber" dark={dark} delay={0.1} />
        <StatCard icon={Users} label="Mijozlar" value={312} sub="Jami bazada" trend="up" trendVal={21} color="emerald" dark={dark} delay={0.15} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
          className={`xl:col-span-2 rounded-2xl p-5 ${dark ? "bg-white/4 backdrop-blur-xl border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className={`font-black text-base ${dark ? "text-white" : "text-gray-900"}`}>Daromad dinamikasi</h3>
              <p className={`text-xs ${dark ? "text-white/40" : "text-gray-400"}`}>Oxirgi 7 oy</p>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full font-semibold ${dark ? "bg-indigo-500/20 text-indigo-300" : "bg-indigo-50 text-indigo-600"}`}>so'm</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: textColor, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
              <Tooltip content={<CustomTooltip dark={dark} />} />
              <Area type="monotone" dataKey="revenue" name="Daromad" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" dot={{ fill: "#6366f1", strokeWidth: 0, r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.5 }}
          className={`rounded-2xl p-5 ${dark ? "bg-white/4 backdrop-blur-xl border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}
        >
          <h3 className={`font-black text-base mb-1 ${dark ? "text-white" : "text-gray-900"}`}>Brand taqsimoti</h3>
          <p className={`text-xs mb-4 ${dark ? "text-white/40" : "text-gray-400"}`}>Bu oy sotiladigan modellar</p>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={4} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                <span className={`text-xs ${dark ? "text-white/60" : "text-gray-500"}`}>{d.name} <span className="font-bold">{d.value}%</span></span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Weekly Bar + Recent mini */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className={`rounded-2xl p-5 ${dark ? "bg-white/4 backdrop-blur-xl border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}
        >
          <h3 className={`font-black text-base mb-4 ${dark ? "text-white" : "text-gray-900"}`}>Haftalik sotuv</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyData} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: textColor, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip dark={dark} />} />
              <Bar dataKey="sold" name="Sotilgan" fill="#22d3ee" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className={`rounded-2xl p-5 ${dark ? "bg-white/4 backdrop-blur-xl border border-white/8" : "bg-white border border-gray-100 shadow-lg"}`}
        >
          <h3 className={`font-black text-base mb-4 ${dark ? "text-white" : "text-gray-900"}`}>Bugungi sotuv</h3>
          <div className="space-y-3">
            {recentSales.slice(0, 4).map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className={`flex items-center justify-between p-3 rounded-xl ${dark ? "bg-white/4" : "bg-gray-50"}`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{i % 2 === 0 ? "📱" : "📲"}</div>
                  <div>
                    <div className={`text-xs font-bold ${dark ? "text-white" : "text-gray-800"}`}>{s.model.split(" ").slice(0, 3).join(" ")}</div>
                    <div className={`text-xs ${dark ? "text-white/40" : "text-gray-400"}`}>{s.buyer.split(" ")[0]}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black text-emerald-400">+{fmtShort(s.profit)}</div>
                  <div className={`text-xs ${dark ? "text-white/30" : "text-gray-400"}`}>{s.date.split(" ")[1]}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}