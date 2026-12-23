import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function OneThing() {
  const [revealed, setRevealed] = useState(false);
  const data = birthdayConfig.oneThing || {};

  const handleReveal = () => {
    soundFx.playUnwrap();
    setRevealed(true);
  };

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="one-thing">
      <div className="luxury-card rounded-3xl p-8 relative">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D98E]">
          <Gift className="w-6 h-6" />
        </div>

        <h2 className="font-serif text-2xl font-bold text-[#F5D98E] mb-4">
          {data.question || "If I could give you one thing for your birthday..."}
        </h2>

        {!revealed ? (
          <button
            onClick={handleReveal}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] font-sans text-xs font-bold shadow-md cursor-pointer shine-btn"
          >
            Reveal My Birthday Wish ✨
          </button>
        ) : (
          <motion.p initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="font-serif italic text-lg text-[#F5F5ED] leading-relaxed">
            &ldquo;{data.answer}&rdquo;
          </motion.p>
        )}
      </div>
    </section>
  );
}
