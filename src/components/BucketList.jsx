import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function BucketList() {
  const [list, setList] = useState(birthdayConfig.bucketList);
  const [particles, setParticles] = useState([]);

  const completedCount = list.filter((item) => item.checked).length;

  const handleToggle = (id, event) => {
    const targetItem = list.find((item) => item.id === id);
    const becameChecked = targetItem && !targetItem.checked;

    soundFx.playClick();
    setList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );

    if (becameChecked && event) {
      const rect = event.currentTarget.getBoundingClientRect();
      const clickX = (event.clientX || (event.touches && event.touches[0].clientX)) - rect.left;
      const clickY = (event.clientY || (event.touches && event.touches[0].clientY)) - rect.top;

      const newParticles = [...Array(6)].map((_, i) => ({
        id: Date.now() + i,
        x: clickX,
        y: clickY,
        angle: Math.random() * 360,
        distance: 30 + Math.random() * 50,
        scale: 0.5 + Math.random() * 0.8,
      }));

      setParticles((prev) => [...prev, ...newParticles]);

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
      }, 1200);
    }
  };

  return (
    <section
      id="bucket-list"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#062C24] via-[#0B3D2E] to-[#080B09] relative overflow-hidden select-none px-4 sm:px-6"
    >
      {/* Decorative golden stars */}
      <div className="absolute top-10 left-6 text-[#D4AF37] text-2xl sm:text-3xl animate-bounce">✨</div>
      <div className="absolute bottom-20 right-6 text-[#F5D98E] text-lg sm:text-xl animate-ping">🌟</div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[#F5D98E] font-poppins text-[11px] sm:text-xs font-semibold uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/40 px-3.5 py-1.5 rounded-full mb-3"
          >
            <span>Adventures Ahead</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-[#F5D98E]"
          >
            Our Friendship Bucket List 🌍
          </motion.h2>
          <p className="font-cormorant italic text-base sm:text-lg md:text-xl text-[#B7C9BC] mt-2 px-2">
            Every crazy plan we still have to check off together! ({completedCount}/{list.length} checked)
          </p>
        </div>

        {/* Bucket List Grid */}
        <div className="luxury-card p-4 sm:p-8 md:p-10 rounded-3xl flex flex-col gap-3.5 relative overflow-hidden">
          {list.map((item) => (
            <button
              key={item.id}
              onClick={(e) => handleToggle(item.id, e)}
              className="flex items-center text-left gap-3.5 p-3.5 sm:p-4 rounded-2xl hover:bg-[#080B09]/55 focus:bg-[#080B09]/70 transition-all duration-300 w-full group relative focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40 cursor-pointer touch-target border border-transparent hover:border-[#D4AF37]/25"
            >
              {/* Checkbox (Gold circle) */}
              <div
                className={`w-8 sm:w-9 h-8 sm:h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 flex-shrink-0 ${
                  item.checked
                    ? "bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] border-[#F5F5ED] text-[#080B09] shadow-md shadow-[#D4AF37]/30 scale-105"
                    : "border-[#D4AF37]/50 bg-[#080B09]/60 text-transparent group-hover:border-[#F5D98E]"
                }`}
              >
                {item.checked ? (
                  <Check className="w-4 h-4 stroke-[3px]" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#F5D98E]" />
                )}
              </div>

              {/* Text */}
              <span
                className={`font-poppins text-xs sm:text-sm md:text-base font-medium tracking-wide transition-all duration-300 flex-1 ${
                  item.checked
                    ? "text-[#B7C9BC]/50 line-through"
                    : "text-[#F5F5ED] group-hover:text-[#F5D98E]"
                }`}
              >
                {item.text}
              </span>

              {/* Sparkle icon when checked */}
              {item.checked && (
                <Sparkles className="w-4 h-4 text-[#F5D98E] animate-pulse flex-shrink-0" />
              )}
            </button>
          ))}

          {/* Floating click particles */}
          <AnimatePresence>
            {particles.map((p) => {
              const rad = (p.angle * Math.PI) / 180;
              const moveX = Math.cos(rad) * p.distance;
              const moveY = Math.sin(rad) * p.distance - 40;

              return (
                <motion.div
                  key={p.id}
                  initial={{ x: p.x, y: p.y, scale: 0, opacity: 1 }}
                  animate={{
                    x: p.x + moveX,
                    y: p.y + moveY,
                    scale: p.scale,
                    opacity: 0
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute pointer-events-none text-[#F5D98E] text-base sm:text-lg z-20"
                >
                  ✨
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
