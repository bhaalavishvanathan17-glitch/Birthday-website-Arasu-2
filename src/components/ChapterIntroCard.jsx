import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function ChapterIntroCard({ number, title, subtitle, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 bg-[#062C24]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center text-[#F5F5ED] select-none"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-md w-full luxury-card p-8 rounded-3xl shadow-2xl relative"
      >
        <div className="inline-flex items-center space-x-2 bg-[#080B09]/80 px-4 py-1.5 rounded-full text-xs font-mono text-[#F5D98E] border border-[#D4AF37]/40 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>CHAPTER {number}</span>
        </div>

        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F5D98E] mb-3">
          {title}
        </h2>

        <p className="font-sans italic text-[#B7C9BC] text-sm md:text-base leading-relaxed mb-6">
          &ldquo;{subtitle}&rdquo;
        </p>

        <button
          onClick={onComplete}
          className="px-5 py-2 rounded-full bg-[#102E25] hover:bg-[#0B3D2E] text-[#F5D98E] text-xs font-mono inline-flex items-center space-x-1.5 border border-[#D4AF37]/35 cursor-pointer"
        >
          <span>Continue</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </motion.div>
  );
}
