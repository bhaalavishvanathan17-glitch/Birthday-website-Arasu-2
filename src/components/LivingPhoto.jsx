import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function LivingPhoto() {
  const [zoomed, setZoomed] = useState(false);
  const photo = (birthdayConfig.gallery && birthdayConfig.gallery[0]) || {};

  const handleTap = () => {
    soundFx.playPop();
    setZoomed(!zoomed);
  };

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="living-photo">
      <div className="luxury-card rounded-3xl p-6 relative">
        <h2 className="font-serif text-2xl font-bold text-[#F5D98E] mb-2">
          Living Memory Snapshot ✨
        </h2>
        <p className="text-[#B7C9BC] text-xs mb-4">
          Tap the photo to reveal what I remember most about this day!
        </p>

        <div
          onClick={handleTap}
          className={`relative w-full rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 mb-4 bg-[#080B09]/40 ${
            zoomed
              ? "border-[#D4AF37]/80 shadow-[0_0_25px_rgba(212,175,55,0.35)]"
              : "border-[#D4AF37]/25"
          }`}
        >
          <img
            src={photo.url || "/Assets/1st photo Jan 5.jpg"}
            alt="Living Photo"
            className="w-full h-auto block transition-all duration-500"
          />

          {!zoomed && (
            <div className="absolute inset-0 flex items-end justify-center pb-4 pointer-events-none">
              <div className="bg-[#080B09]/75 backdrop-blur-sm rounded-full px-4 py-1.5 border border-[#D4AF37]/35">
                <p className="text-[#F5D98E] text-[10px] font-mono uppercase tracking-wider">
                  ✨ Tap to reveal the memory
                </p>
              </div>
            </div>
          )}
        </div>

        <AnimatePresence>
          {zoomed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="p-3.5 bg-[#080B09]/80 rounded-xl border border-[#D4AF37]/30 text-xs text-[#F5F5ED] font-serif italic"
            >
              &ldquo;What I remember most about this moment: your unfiltered laugh and chaotic energy turned an ordinary day into one of my favourite memories! 💚✨&rdquo;
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
