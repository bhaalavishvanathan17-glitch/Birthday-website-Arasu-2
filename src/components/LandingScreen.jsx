import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sparkles } from "lucide-react";

export default function LandingScreen({ onOpen }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 2200);
    const timer2 = setTimeout(() => setStep(2), 4400);
    const timer3 = setTimeout(() => setStep(3), 6600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#080B09] via-[#062C24] to-[#0B3D2E] flex flex-col items-center justify-center z-40 px-6 text-center select-none overflow-hidden">
      {/* Dynamic Floating Background Sparkles */}
      <div className="absolute inset-0 pointer-events-none opacity-30 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-[#F5D98E] text-2xl animate-bounce"
            style={{
              left: `${(i * 19) % 95}%`,
              top: `${(i * 23) % 95}%`,
              animationDelay: `${(i % 4) * 0.8}s`,
              animationDuration: `${3 + (i % 4)}s`,
            }}
          >
            {i % 2 === 0 ? "✨" : "🌟"}
          </div>
        ))}
      </div>

      <div className="max-w-2xl w-full flex flex-col items-center justify-center relative z-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.p
              key="text0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="font-playfair italic text-2xl md:text-3xl lg:text-4xl text-[#F5D98E] font-medium"
            >
              &ldquo;Hey bestie, I made something special for you...&rdquo;
            </motion.p>
          )}

          {step === 1 && (
            <motion.p
              key="text1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="font-playfair text-2xl md:text-3xl lg:text-4xl text-[#F5F5ED] font-medium"
            >
              &ldquo;Because today isn&apos;t just another day.&rdquo;
            </motion.p>
          )}

          {step === 2 && (
            <motion.div
              key="text2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center gap-4"
            >
              <h1 className="font-playfair font-bold text-3xl md:text-5xl text-[#F5D98E]">
                Today is YOUR day, Bestie! 💚
              </h1>
            </motion.div>
          )}

          {step >= 3 && (
            <motion.div
              key="cta"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="relative group">
                <motion.div
                  className="absolute -inset-1.5 bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] rounded-full blur opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <button
                  onClick={onOpen}
                  aria-label="Open Birthday Surprise"
                  className="relative px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] text-[#080B09] rounded-full font-poppins font-semibold text-lg shadow-lg flex items-center gap-3 cursor-pointer transform hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/40"
                >
                  <Sparkles className="w-5 h-5 text-[#062C24] animate-spin" style={{ animationDuration: "4s" }} />
                  Open Your Birthday Surprise
                  <Star className="w-5 h-5 fill-[#062C24] text-[#062C24] animate-pulse" />
                </button>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 1, duration: 1 }}
                className="font-inter text-xs text-[#B7C9BC] font-medium tracking-wide mt-2"
              >
                (Make sure your volume is on ✨)
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
