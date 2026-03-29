import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import agriLogo from "@/assets/agritrust-logo.png";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Wheat, Sprout, Sun } from "lucide-react";

export default function Splash() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3500); // Increased time for animation
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showSplash && !loading) {
      if (session) {
        navigate("/home", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    }
  }, [showSplash, loading, session, navigate]);

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Sunlight Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: [0, 0.3, 0.5, 0.3], scale: [0.5, 1.5, 2, 1.5], rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] pointer-events-none flex items-center justify-center"
          >
            <div className="w-[800px] h-[800px] rounded-full bg-yellow-400/10 blur-[100px]" />
          </motion.div>

          {/* Floating Leaves */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "100vh", x: Math.random() * 400 - 200, opacity: 0, rotate: 0 }}
              animate={{
                y: "-20vh",
                x: Math.random() * 400 - 200,
                opacity: [0, 1, 0],
                rotate: 360,
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute text-green-400/30"
              style={{ left: `${20 + Math.random() * 60}%` }}
            >
              <Leaf size={24 + Math.random() * 24} />
            </motion.div>
          ))}

          {/* Central Animation Container */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Growing Crops Around Logo */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Left Crop (Wheat) */}
              <motion.div
                initial={{ scale: 0, opacity: 0, rotate: -45, x: -20, y: 40 }}
                animate={{ scale: 1, opacity: 1, rotate: -15, x: -60, y: 10 }}
                transition={{ duration: 1.2, delay: 0.5, type: "spring" }}
                className="absolute text-yellow-500/80"
              >
                <Wheat size={48} strokeWidth={1.5} />
              </motion.div>

              {/* Right Crop (Sprout) */}
              <motion.div
                initial={{ scale: 0, opacity: 0, rotate: 45, x: 20, y: 40 }}
                animate={{ scale: 1, opacity: 1, rotate: 15, x: 60, y: 10 }}
                transition={{ duration: 1.2, delay: 0.7, type: "spring" }}
                className="absolute text-emerald-400/80"
              >
                <Sprout size={48} strokeWidth={1.5} />
              </motion.div>

              {/* Top Sun */}
              <motion.div
                initial={{ scale: 0, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: -60 }}
                transition={{ duration: 1, delay: 0.9, type: "spring" }}
                className="absolute text-yellow-300/60"
              >
                <Sun size={40} strokeWidth={1.5} />
              </motion.div>

              {/* Logo */}
              <motion.div
                initial={{ scale: 0, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 1, type: "spring", bounce: 0.5 }}
                className="relative z-20 h-32 w-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.3)] border border-white/20"
              >
                <img src={agriLogo} alt="AgriTrust" className="h-20 w-20 object-contain drop-shadow-lg" />
              </motion.div>
            </div>

            {/* Text Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-8 text-center"
            >
              <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-md">
                AgriTrust <span className="text-emerald-400">Chain</span>
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.8 }}
                className="text-emerald-100/80 text-sm mt-2 font-medium tracking-wide uppercase"
              >
                Empowering Farmers, Ensuring Trust
              </motion.p>
            </motion.div>

            {/* Loading Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 2.2 }}
              className="flex gap-2 mt-10"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
              ))}
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="absolute bottom-8 text-emerald-200/40 text-xs font-mono tracking-widest uppercase"
          >
            Powered by Blockchain & AI
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
