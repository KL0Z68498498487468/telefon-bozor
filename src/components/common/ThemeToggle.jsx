import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ dark, setDark }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setDark(!dark)}
      className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${dark ? "bg-indigo-600" : "bg-gray-200"}`}
    >
      <motion.div
        animate={{ x: dark ? 28 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center"
      >
        {dark ? <Moon size={10} className="text-indigo-600" /> : <Sun size={10} className="text-amber-500" />}
      </motion.div>
    </motion.button>
  );
}