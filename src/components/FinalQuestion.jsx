import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function FinalQuestion({ onAnswer }) {
  const [answered, setAnswered] = useState(false);
  const questionText = birthdayConfig.finalQuestionText || "Ready to create a million more crazy memories together?";

  const handleAnswer = () => {
    soundFx.playUnwrap();
    setAnswered(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.5 },
      colors: ["#D4AF37", "#F5D98E", "#10B981", "#F5F5ED"]
    });
    if (onAnswer) onAnswer();
  };

  return (
    <section className="py-24 px-4 max-w-2xl mx-auto text-center" id="final-question">
      <div className="luxury-card rounded-3xl p-8 md:p-12 shadow-2xl relative select-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#F5D98E] border border-[#D4AF37]/45"
        >
          <Sparkles className="w-8 h-8 text-[#D4AF37]" />
        </motion.div>

        <p className="text-xs text-[#D4AF37] font-mono uppercase tracking-widest mb-3">
          One Last Bestie Check-In
        </p>

        <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#F5D98E] mb-8 leading-tight">
          &ldquo;{questionText}&rdquo;
        </h2>

        {!answered ? (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm mx-auto">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAnswer}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] font-bold text-base shadow-xl border border-[#F5F5ED]/40 shine-btn cursor-pointer"
            >
              YES! 🎉
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAnswer}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#0B3D2E] to-[#102E25] text-[#F5D98E] font-bold text-base shadow-xl border border-[#D4AF37]/50 shine-btn cursor-pointer"
            >
              BORN READY! 💚
            </motion.button>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <p className="text-emerald-300 font-serif text-lg font-bold">
              💚 Besties Forever! Let&apos;s make this year unforgettable! ✨
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
