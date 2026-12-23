import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import confetti from "canvas-confetti";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function GiftBox() {
  const [isOpen, setIsOpen] = useState(false);
  const giftData = birthdayConfig.gift || {};

  const handleOpenGift = () => {
    soundFx.playUnwrap();
    setIsOpen(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#D4AF37", "#F5D98E", "#10B981", "#062C24", "#F5F5ED"]
    });
  };

  return (
    <section id="gift" className="py-24 bg-gradient-to-b from-[#080B09] via-[#062C24] to-[#0B3D2E] text-[#F5F5ED] relative overflow-hidden select-none px-6">
      <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center text-center">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#F5D98E] font-mono text-xs uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/40 px-4 py-1.5 rounded-full mb-3 shadow-md"
          >
            <span>Final Surprise</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#F5D98E] via-[#F5F5ED] to-[#D4AF37] bg-clip-text text-transparent"
          >
            {giftData.heading || "One Last Surprise For My Bestie 🎁"}
          </motion.h2>
        </div>

        {/* 3D Dimensional Gift Box Presentation */}
        <motion.button
          whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpenGift}
          className="luxury-card p-8 rounded-3xl max-w-md w-full flex flex-col items-center gap-4 cursor-pointer hover:border-[#D4AF37]/65 shine-btn transform-gpu"
        >
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] flex items-center justify-center text-5xl shadow-[0_0_30px_rgba(212,175,55,0.4)] border border-[#F5F5ED]/45 animate-bounce">
            🎁
          </div>
          <p className="font-serif font-bold text-lg text-[#F5F5ED]">
            Tap to Unwrap Your Final Birthday Gift 🎁
          </p>
          <span className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] rounded-full text-xs font-bold shadow-md">
            {giftData.buttonText || "Open the Gift 🎁"}
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080B09]/92 backdrop-blur-md flex items-center justify-center px-4"
          >
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ scale: 0.75, y: 40, rotateX: 15 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.75, y: 40 }}
              className="luxury-card border-[#D4AF37]/60 max-w-md w-full p-6 md:p-8 rounded-3xl relative z-10 text-center text-[#F5F5ED] shadow-2xl select-none"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#080B09]/70 text-[#F5D98E] hover:bg-[#0B3D2E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-6xl mb-3">🎁</div>
              <h3 className="font-serif text-2xl font-bold text-[#F5D98E] mb-4 border-b border-[#D4AF37]/25 pb-3">
                {giftData.finalWishes || "Happy Birthday, My Favourite Bestie! 💚"}
              </h3>
              <p className="font-serif italic text-base md:text-lg text-[#F5F5ED] leading-relaxed mb-6">
                &ldquo;{giftData.message}&rdquo;
              </p>
              <div className="flex justify-center text-[#F5D98E] gap-2 text-xl">
                ✨ 💚 ✨
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
