import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Package, ShoppingBag, TrendingUp, ChevronRight, Menu, Smartphone } from "lucide-react";

export default function Sidebar({ page, setPage, dark, collapsed, setCollapsed }) {
  const nav = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "ombor", icon: Package, label: "Ombor" },
    { id: "sotilgan", icon: ShoppingBag, label: "Sotilgan" },
    { id: "top", icon: TrendingUp, label: "Top Sotuv" },
  ];

  return (
    <motion.aside
      animate={{ width: collapsed ? 70 : 230 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={`fixed top-0 left-0 h-full z-40 flex flex-col pt-6 pb-4 overflow-hidden
        ${dark
          ? "bg-[#0d1117]/90 backdrop-blur-2xl border-r border-white/8"
          : "bg-white/90 backdrop-blur-2xl border-r border-gray-100 shadow-xl"}`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 mb-8 ${collapsed ? "justify-center" : ""}`}>
        <motion.div
          whileHover={{ rotate: 12 }}
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0"
        >
          <Smartphone size={18} className="text-white" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
              <div className={`font-black text-sm leading-tight ${dark ? "text-white" : "text-gray-900"}`}>PhoneHub</div>
              <div className="text-xs text-indigo-400 font-medium">Qayta sotuv</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-2 flex-1">
        {nav.map(({ id, icon: Icon, label }) => {
          const active = page === id;
          return (
            <motion.button
              key={id}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setPage(id)}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 w-full transition-all duration-200 relative
                ${active
                  ? "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : dark ? "text-white/50 hover:text-white hover:bg-white/6" : "text-gray-400 hover:text-gray-800 hover:bg-gray-50"
                }
                ${collapsed ? "justify-center" : ""}`}
            >
              <Icon size={19} className="flex-shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-semibold whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
              {active && <motion.div layoutId="activeNav" className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 -z-10" />}
            </motion.button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`mx-auto p-2 rounded-lg transition-all ${dark ? "text-white/30 hover:text-white hover:bg-white/8" : "text-gray-400 hover:bg-gray-100"}`}
      >
        {collapsed ? <ChevronRight size={18} /> : <Menu size={18} />}
      </button>
    </motion.aside>
  );
}