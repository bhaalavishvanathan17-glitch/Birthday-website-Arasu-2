import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function EasterEggs() {
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    let keyBuffer = "";
    const handleKeyDown = (e) => {
      const char = e.key.toLowerCase();
      keyBuffer = (keyBuffer + char).slice(-6);
      if (keyBuffer === "bestie") {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#D4AF37", "#F5D98E", "#10B981", "#062C24", "#F5F5ED"]
        });
        setToastMessage("✨ You typed 'BESTIE'! Friendship sparkle burst activated! 💚🎉");
        setTimeout(() => setToastMessage(null), 4000);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#0B3D2E] to-[#102E25] text-[#F5D98E] font-medium text-xs md:text-sm px-5 py-3 rounded-2xl shadow-2xl border border-[#D4AF37]/50 flex items-center space-x-2 pointer-events-none"
        >
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
