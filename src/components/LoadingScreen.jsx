import React from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#080B09] via-[#062C24] to-[#0B3D2E] flex flex-col items-center justify-center z-50 overflow-hidden">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{
          scale: [0.9, 1.15, 0.95],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="w-20 h-20 rounded-full bg-[#102E25] border border-[#D4AF37]/50 flex items-center justify-center text-4xl md:text-5xl mb-6 select-none shadow-[0_0_35px_rgba(212,175,55,0.3)]"
        aria-hidden="true"
      >
        ✨
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-serif text-lg md:text-2xl font-semibold text-[#F5D98E] tracking-wider text-center px-4"
      >
        Preparing a special birthday surprise for my bestie...
      </motion.h1>

      {/* Decorative golden ambient particles */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#D4AF37] rounded-full animate-ping" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-[#F5D98E]/70 rounded-full animate-bounce" />
        <div className="absolute top-1/3 right-1/3 text-[#F5D98E] text-sm animate-pulse">🌟</div>
      </div>
    </div>
  );
}
