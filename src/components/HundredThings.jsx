import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, RefreshCw } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function HundredThings() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = birthdayConfig.hundredThings || [
    "Your contagious laugh",
    "Your unlimited chaotic energy",
    "Your rock-solid loyalty as a best friend"
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="py-14 sm:py-16 px-4 max-w-xl mx-auto text-center select-none" id="hundred-things">
      <div className="mb-6 sm:mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5D98E] mb-2">
          100 Things That Make You an Amazing Bestie
        </h2>
        <p className="text-[#B7C9BC] text-xs sm:text-sm px-2">
          A small list celebrating your personality, funny habits, kindness, and unbeatable friendship!
        </p>
      </div>

      <div className="luxury-card rounded-3xl p-5 sm:p-8 relative overflow-hidden">
        {/* Progress Counter */}
        <div className="inline-flex items-center space-x-1.5 bg-[#080B09]/80 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono text-[#F5D98E] border border-[#D4AF37]/40 mb-5 sm:mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Thing #{currentIndex + 1} / {items.length}</span>
        </div>

        {/* Current Thing Card */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="min-h-[110px] sm:min-h-[120px] flex items-center justify-center p-4 sm:p-6 rounded-2xl bg-[#080B09]/70 border border-[#D4AF37]/25 mb-6 sm:mb-8 shadow-inner"
        >
          <p className="font-serif text-base sm:text-lg md:text-xl font-medium text-[#F5F5ED] leading-relaxed px-2">
            &ldquo;{items[currentIndex]}&rdquo;
          </p>
        </motion.div>

        {/* Reveal Next Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleNext}
          className="w-full py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] text-[#080B09] font-semibold text-sm sm:text-base shadow-lg flex items-center justify-center space-x-2 border border-[#F5F5ED]/40 cursor-pointer touch-target shine-btn"
        >
          <span>Reveal Another 💚</span>
          <RefreshCw className="w-4 h-4 text-[#080B09]" />
        </motion.button>
      </div>
    </section>
  );
}
