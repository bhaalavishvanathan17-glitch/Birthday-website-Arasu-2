import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function BirthdayCake() {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showWish, setShowWish] = useState(false);

  const handleMakeWish = () => {
    soundFx.playUnwrap();
    setCandlesBlown(true);
    confetti({
      particleCount: 130,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#D4AF37", "#F5D98E", "#10B981", "#062C24", "#F5F5ED"]
    });
    setTimeout(() => {
      setShowWish(true);
    }, 800);
  };

  return (
    <section className="py-12 px-4 max-w-xl mx-auto text-center" id="cake">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="luxury-card rounded-3xl p-8 relative overflow-hidden"
      >
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F5D98E] mb-2">
          Make a Birthday Wish 🎂
        </h2>
        <p className="text-[#B7C9BC] text-sm mb-6">
          Close your eyes, wish for everything amazing ahead, and blow out the candles!
        </p>

        {/* Luxury Emerald & Gold Cake Illustration */}
        <div className="relative w-48 h-48 mx-auto my-6 flex flex-col items-center justify-end">
          {/* Candles */}
          <div className="flex justify-center space-x-4 mb-1 z-10">
            {[1, 2, 3].map((id) => (
              <div key={id} className="flex flex-col items-center">
                {/* Flame */}
                {!candlesBlown ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 0.6, repeat: Infinity, repeatType: "mirror", delay: id * 0.15 }}
                    className="w-4 h-6 bg-gradient-to-t from-[#D4AF37] via-[#F5D98E] to-[#FFFDF9] rounded-full shadow-[0_0_14px_#D4AF37] mb-1"
                  />
                ) : (
                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 0, y: -12 }}
                    className="w-2 h-4 text-xs text-[#B7C9BC]"
                  >
                    💨
                  </motion.div>
                )}
                {/* Candle Body */}
                <div className="w-2.5 h-10 bg-gradient-to-b from-[#F5D98E] to-[#D4AF37] rounded-sm shadow-sm border border-[#F5F5ED]/30" />
              </div>
            ))}
          </div>

          {/* Cake Layers */}
          <div className="w-44 h-14 bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] rounded-t-2xl border-t-4 border-[#F5F5ED] flex items-center justify-center text-xl shadow-md">
            ✨ 🌟 ✨
          </div>
          <div className="w-52 h-16 bg-gradient-to-r from-[#062C24] via-[#0B3D2E] to-[#062C24] rounded-b-2xl border-t-2 border-[#D4AF37]/60 border-b-2 border-[#D4AF37]/30 flex items-center justify-center text-2xl shadow-lg">
            🎉 💚 🎉
          </div>
        </div>

        {/* Action Button */}
        {!candlesBlown ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleMakeWish}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] text-[#080B09] font-semibold shadow-lg hover:shadow-[#D4AF37]/35 border border-[#F5F5ED]/40 transition-all text-base cursor-pointer shine-btn"
          >
            Blow Out Candles &amp; Make a Wish 🎂
          </motion.button>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-emerald-300 font-medium text-sm mb-4">
              ✨ Your birthday wish is on its way to the stars ✨
            </p>
          </motion.div>
        )}

        {/* Wish Response Card */}
        <AnimatePresence>
          {showWish && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mt-6 p-5 rounded-2xl bg-[#080B09]/70 border border-[#D4AF37]/35 text-[#F5F5ED] text-sm leading-relaxed shadow-inner"
            >
              <p className="font-serif italic">
                &ldquo;{birthdayConfig.wishResponse}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
