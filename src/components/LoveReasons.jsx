import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function LoveReasons() {
  const [index, setIndex] = useState(0);
  const reasons = birthdayConfig.reasons || [];

  const handleNextReason = () => {
    setIndex((prev) => (prev + 1) % reasons.length);
  };

  return (
    <section id="reasons" className="py-24 bg-gradient-to-b from-[#0B3D2E] via-[#062C24] to-[#080B09] text-[#F5F5ED] relative overflow-hidden select-none px-6">
      <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center text-center">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#F5D98E] font-mono text-xs uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/40 px-4 py-1.5 rounded-full mb-3 shadow-md"
          >
            <span>Bestie Appreciation</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#F5D98E] via-[#F5F5ED] to-[#D4AF37] bg-clip-text text-transparent"
          >
            Reasons You&apos;re My Favourite Bestie 💚
          </motion.h2>
        </div>

        <div className="w-full min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.4 }}
              className="luxury-card p-8 rounded-3xl w-full max-w-xl flex flex-col items-center justify-center gap-4 relative"
            >
              <span className="font-mono text-xs font-bold text-[#F5D98E] uppercase tracking-widest bg-[#080B09]/80 px-3 py-1 rounded-full border border-[#D4AF37]/35">
                Reason #{index + 1}
              </span>

              <p className="font-serif italic text-xl md:text-2xl text-[#F5F5ED] leading-relaxed max-w-lg">
                &ldquo;{reasons[index]}&rdquo;
              </p>

              <div className="flex gap-1 text-[#D4AF37]">
                <Sparkles className="w-4 h-4" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNextReason}
          className="mt-8 px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] text-[#080B09] font-serif font-bold text-base rounded-full shadow-xl flex items-center gap-2 cursor-pointer border border-[#F5F5ED]/40 shine-btn"
        >
          <span>Show Me Another Reason ✨</span>
        </motion.button>
      </div>
    </section>
  );
}
