import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function MemoryConstellation() {
  const [activeStar, setActiveStar] = useState(null);
  const stars = birthdayConfig.constellation || [];

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto" id="constellation">
      <div className="text-center mb-10">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F5D98E] mb-2 flex items-center justify-center space-x-2">
          <Sparkles className="w-8 h-8 text-[#D4AF37]" />
          <span>Our Friendship Stars ✨</span>
        </h2>
        <p className="text-[#B7C9BC] text-sm max-w-md mx-auto">
          Every glowing golden star represents a special memory from our friendship. Tap any star to revisit the moment!
        </p>
      </div>

      {/* Constellation Canvas Container */}
      <div className="relative w-full h-[400px] md:h-[480px] bg-gradient-to-b from-[#080B09] via-[#062C24] to-[#080B09] rounded-3xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl flex items-center justify-center">
        {/* Background Ambient Star Dust */}
        {[...Array(32)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full opacity-45 animate-pulse ${
              i % 3 === 0 ? "bg-[#F5D98E]" : "bg-[#F5F5ED]"
            }`}
            style={{
              width: `${1 + (i % 3)}px`,
              height: `${1 + (i % 3)}px`,
              top: `${(i * 19) % 100}%`,
              left: `${(i * 31) % 100}%`,
              animationDuration: `${2 + (i % 4)}s`
            }}
          />
        ))}

        {/* Interactive Constellation Stars */}
        {stars.map((star) => (
          <motion.div
            key={star.id}
            style={{ top: `${star.y}%`, left: `${star.x}%` }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
            whileHover={{ scale: 1.35 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setActiveStar(star)}
          >
            <div className="relative flex flex-col items-center group">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] flex items-center justify-center shadow-[0_0_16px_#D4AF37] group-hover:shadow-[0_0_26px_#F5D98E]">
                <Sparkles className="w-3.5 h-3.5 text-[#080B09]" />
              </div>
              <span className="mt-1 text-[11px] font-medium text-[#F5D98E] bg-[#080B09]/85 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/35 whitespace-nowrap opacity-85 group-hover:opacity-100">
                {star.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Star Memory Modal */}
      <AnimatePresence>
        {activeStar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#080B09]/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setActiveStar(null)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="luxury-card rounded-3xl p-6 max-w-sm w-full text-center relative shadow-2xl text-[#F5F5ED]"
            >
              <button
                onClick={() => setActiveStar(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#080B09]/70 text-[#F5D98E] hover:bg-[#0B3D2E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D98E]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5D98E] mb-1">
                {activeStar.name}
              </h3>
              <p className="text-xs text-[#D4AF37] font-mono mb-4">{activeStar.date}</p>

              {activeStar.image && (
                <div className="w-full rounded-xl overflow-hidden mb-4 border border-[#D4AF37]/25 shadow-md bg-[#080B09]/40">
                  <img
                    src={activeStar.image}
                    alt={activeStar.name}
                    className="w-full h-auto block"
                  />
                </div>
              )}

              <p className="text-sm text-[#B7C9BC] leading-relaxed font-sans">
                &ldquo;{activeStar.text}&rdquo;
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
