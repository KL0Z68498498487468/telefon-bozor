import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell } from "lucide-react";
import Sidebar from "./components/common/Sidebar";
import ThemeToggle from "./components/common/ThemeToggle";
import DashboardPage from "./pages/dashboard/DashboardPage";
import OmborPage from "./pages/ombor/OmborPage";
import SotilganPage from "./pages/sotilgan/SotilganPage";
import TopSotuvPage from "./pages/top/TopSotuvPage";

export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const pageLabels = { dashboard: "Dashboard", ombor: "Ombor", sotilgan: "Sotilgan", top: "Top Sotuv" };
  const sideW = collapsed ? 70 : 230;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${dark ? "bg-[#080c14]" : "bg-gray-50"}`}
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      <Sidebar page={page} setPage={setPage} dark={dark} collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main */}
      <motion.main
        animate={{ marginLeft: sideW }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="min-h-screen"
      >
        {/* Topbar */}
        <div className={`sticky top-0 z-30 flex items-center justify-between px-6 py-4 border-b ${dark ? "bg-[#080c14]/80 backdrop-blur-xl border-white/6" : "bg-white/80 backdrop-blur-xl border-gray-100"}`}>
          <div>
            <h1 className={`text-xl font-black ${dark ? "text-white" : "text-gray-900"}`}>{pageLabels[page]}</h1>
            <p className={`text-xs ${dark ? "text-white/30" : "text-gray-400"}`}>
              {new Date().toLocaleDateString("uz-UZ", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className={`relative p-2 rounded-xl ${dark ? "bg-white/6 text-white/60 hover:bg-white/10" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
              <Bell size={17} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-[#080c14]" />
            </motion.button>
            <ThemeToggle dark={dark} setDark={setDark} />
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white text-xs font-black shadow-lg">A</div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {page === "dashboard" && <DashboardPage dark={dark} />}
              {page === "ombor" && <OmborPage dark={dark} />}
              {page === "sotilgan" && <SotilganPage dark={dark} />}
              {page === "top" && <TopSotuvPage dark={dark} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.main>
    </div>
  );
}