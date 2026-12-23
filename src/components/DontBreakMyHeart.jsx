import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "../utils/SoundManager";

export default function DontBreakMyHeart() {
  const [caught, setCaught] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleHover = () => {
    if (caught) return;
    const newX = (Math.random() - 0.5) * 200;
    const newY = (Math.random() - 0.5) * 150;
    setPos({ x: newX, y: newY });
  };

  const handleCatch = () => {
    soundFx.playUnwrap();
    setCaught(true);
  };

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="dont-break">
      <div className="luxury-card rounded-3xl p-6 relative min-h-[260px] flex flex-col items-center justify-center">
        <h2 className="font-serif text-2xl font-bold text-[#F5D98E] mb-2">
          Catch the Birthday Gift! 🎁
        </h2>
        <p className="text-[#B7C9BC] text-xs mb-6">
          Try catching the runaway golden star before it dodges you!
        </p>

        {!caught ? (
          <motion.button
            animate={{ x: pos.x, y: pos.y }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            onMouseEnter={handleHover}
            onClick={handleCatch}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] text-[#080B09] flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(212,175,55,0.4)] border border-[#F5F5ED]/40 cursor-pointer"
          >
            🌟
          </motion.button>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <p className="font-serif text-lg font-bold text-[#F5D98E] mb-2">
              Got it! Bestie reflexes undefeated—now go enjoy your day! 💚🎉
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
