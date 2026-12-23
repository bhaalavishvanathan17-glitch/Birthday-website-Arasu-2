import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { soundFx } from "../utils/SoundManager";

export default function LoveMeter() {
  const [val, setVal] = useState(50);
  const [isCalculated, setIsCalculated] = useState(false);

  const handleCalculate = () => {
    soundFx.playPop();
    setIsCalculated(true);
    setVal(100);
  };

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="love-meter">
      <div className="mb-6">
        <h2 className="font-serif text-3xl font-bold text-[#F5D98E] mb-2 flex items-center justify-center space-x-2">
          <Activity className="w-7 h-7 text-[#D4AF37]" />
          <span>Bestie Bond Meter 📊</span>
        </h2>
        <p className="text-[#B7C9BC] text-sm">
          Slide the meter to measure how iconic our friendship really is!
        </p>
      </div>

      <div className="luxury-card rounded-3xl p-6 relative">
        {!isCalculated ? (
          <>
            <div className="flex justify-between text-xs font-mono text-[#F5D98E] mb-2">
              <span>100% Loyal 💚</span>
              <span>Off The Charts 🚀</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={val}
              onChange={(e) => {
                setVal(e.target.value);
                soundFx.playClick();
              }}
              className="w-full h-3 bg-[#080B09] rounded-lg appearance-none cursor-pointer accent-[#D4AF37] mb-6"
            />
            <button
              onClick={handleCalculate}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] font-bold text-sm shadow-lg shine-btn cursor-pointer"
            >
              Calculate Bestie Bond ✨
            </button>
          </>
        ) : (
          <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="p-4">
            <div className="text-3xl sm:text-4xl text-[#F5D98E] font-bold mb-2 font-mono">OVERFLOW! 🌟</div>
            <p className="font-serif text-xl text-[#F5F5ED] italic mb-4">
              &ldquo;True best-friendship cannot be measured—it goes way beyond infinity! 💚✨&rdquo;
            </p>
            <button
              onClick={() => setIsCalculated(false)}
              className="px-5 py-2 rounded-full bg-[#080B09]/70 text-[#F5D98E] text-xs font-mono border border-[#D4AF37]/35 cursor-pointer hover:bg-[#102E25]"
            >
              Measure Again 🔄
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
