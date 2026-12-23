import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw, X } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function FinalMessage({ onReplay }) {
  const [clickCount, setClickCount] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  const handleSecretClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);

    if (nextCount >= (birthdayConfig.easterEgg?.clickHeartCount || 5)) {
      setShowSecret(true);
      setClickCount(0);
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-[#062C24] via-[#080B09] to-[#062C24] text-[#F5F5ED] relative overflow-hidden select-none px-6 flex flex-col items-center justify-center min-h-[85vh]" id="final-message">
      {/* Ambient golden stars background */}
      <div className="absolute inset-0 pointer-events-none opacity-45">
        {[...Array(35)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-pulse ${i % 2 === 0 ? "bg-[#F5D98E]" : "bg-[#F5F5ED]"}`}
            style={{
              width: `${1 + (i % 3)}px`,
              height: `${1 + (i % 3)}px`,
              top: `${(i * 19) % 100}%`,
              left: `${(i * 29) % 100}%`,
              animationDelay: `${(i % 5) * 0.6}s`,
              animationDuration: `${2 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6 relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif font-bold text-3xl md:text-5xl bg-gradient-to-r from-[#F5D98E] via-[#F5F5ED] to-[#D4AF37] bg-clip-text text-transparent leading-tight"
        >
          Happy Birthday, {birthdayConfig.birthdayPerson || "Harini"}! 💚
        </motion.h2>

        {/* Cinematic Subtitles */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-serif italic text-xl md:text-2xl text-[#F5D98E]"
        >
          &ldquo;Cheers to endless laughs and lifelong friendship.&rdquo;
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-sans text-sm md:text-base text-[#B7C9BC] max-w-lg leading-relaxed font-light"
        >
          {birthdayConfig.finalMessage}
        </motion.p>

        {/* Dedication Block */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex flex-col items-center gap-2 mt-4"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
            With endless bestie appreciation,
          </span>

          <span className="font-serif font-bold text-3xl text-[#F5D98E] tracking-wide">
            {birthdayConfig.senderNameDisplay || birthdayConfig.senderName}
          </span>

          {/* Interactive Easter Egg Sparkle Trigger */}
          <button
            onClick={handleSecretClick}
            aria-label="Easter Egg Secret Sparkle"
            className="w-10 h-10 rounded-full bg-[#102E25] hover:bg-[#0B3D2E] text-[#F5D98E] flex items-center justify-center border border-[#D4AF37]/40 cursor-pointer active:scale-90 transition mt-3 focus:outline-none"
          >
            <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
          </button>
        </motion.div>

        {/* Replay Experience Button */}
        {onReplay && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-10"
          >
            <button
              onClick={onReplay}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] font-semibold text-sm shadow-xl hover:shadow-[#D4AF37]/30 flex items-center space-x-2 border border-[#F5F5ED]/40 cursor-pointer shine-btn"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Experience It Again ✨</span>
            </button>
          </motion.div>
        )}
      </div>

      {/* Secret Easter Egg Modal */}
      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080B09]/92 backdrop-blur-md flex items-center justify-center px-6"
          >
            <div className="absolute inset-0" onClick={() => setShowSecret(false)} />

            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="luxury-card border-[#D4AF37]/50 p-6 md:p-8 rounded-3xl max-w-md w-full relative z-10 text-center flex flex-col items-center gap-4 text-[#F5F5ED] shadow-2xl"
            >
              <button
                onClick={() => setShowSecret(false)}
                aria-label="Close Secret message"
                className="absolute top-4 right-4 text-[#B7C9BC] hover:text-[#F5D98E] cursor-pointer focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 bg-[#D4AF37]/20 border border-[#D4AF37]/40 rounded-full flex items-center justify-center text-[#F5D98E]">
                <Sparkles className="w-6 h-6" />
              </div>

              <h4 className="font-serif text-xl font-bold text-[#F5D98E]">
                You Found the Hidden Bestie Surprise! 🌟
              </h4>

              <p className="font-serif italic text-base md:text-lg text-[#F5F5ED] leading-relaxed">
                &ldquo;{birthdayConfig.easterEgg?.secretMessage}&rdquo;
              </p>

              <button
                onClick={() => setShowSecret(false)}
                className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] rounded-full font-sans text-xs font-semibold shadow-md cursor-pointer"
              >
                Close Surprise 💚
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
