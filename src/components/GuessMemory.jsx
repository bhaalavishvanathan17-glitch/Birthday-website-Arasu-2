import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Eye } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";
import { achievementManager } from "../utils/AchievementManager";

export default function GuessMemory() {
  const [isRevealed, setIsRevealed] = useState(false);
  const data = birthdayConfig.guessMemory || {};

  const handleReveal = () => {
    soundFx.playUnwrap();
    setIsRevealed(true);
    achievementManager.unlock("mystery_explorer", "Mystery Box Explorer");
  };

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="guess-memory">
      <div className="mb-6">
        <h2 className="font-serif text-3xl font-bold text-[#F5D98E] mb-2 flex items-center justify-center space-x-2">
          <HelpCircle className="w-7 h-7 text-[#D4AF37]" />
          <span>Guess Our Memory! 🧩</span>
        </h2>
        <p className="text-[#B7C9BC] text-sm">
          Read the clues below and see if you remember which hangout this photo is from!
        </p>
      </div>

      <div className="luxury-card rounded-3xl p-6 relative">
        {/* Clues */}
        <div className="mb-4 text-left bg-[#080B09]/75 p-4 rounded-2xl border border-[#D4AF37]/25 text-xs text-[#F5F5ED] space-y-1.5 font-mono">
          <p className="font-bold text-[#F5D98E]">CLUES:</p>
          {(data.clues || ["Our frequent hangout spot", "Matching outfits & 3-hour talks"]).map((c, i) => (
            <p key={i}>• {c}</p>
          ))}
        </div>

        <div className="relative w-full rounded-2xl overflow-hidden mb-6 border border-[#D4AF37]/25 bg-[#080B09]/40">
          <img
            src={data.image || "/images/memory2.svg"}
            alt="Guess Memory"
            className={`w-full h-auto block transition-all duration-700 ${
              isRevealed ? "blur-0" : "blur-md"
            }`}
          />
          {!isRevealed && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-[#080B09]/75 backdrop-blur-sm rounded-xl px-4 py-2 border border-[#D4AF37]/35">
                <p className="text-[#F5D98E] text-xs font-mono">🧩 Can you guess this memory?</p>
              </div>
            </div>
          )}
        </div>

        {!isRevealed ? (
          <button
            onClick={handleReveal}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] font-sans text-xs font-bold shadow-md cursor-pointer flex items-center justify-center space-x-2 mx-auto shine-btn"
          >
            <Eye className="w-4 h-4" />
            <span>Reveal Photo &amp; Story</span>
          </button>
        ) : (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-serif text-lg font-bold text-[#F5D98E]">
            &ldquo;{data.title || "Grandin Cafe Coffee & Biryani Hangout ☕"}&rdquo;
          </motion.p>
        )}
      </div>
    </section>
  );
}
