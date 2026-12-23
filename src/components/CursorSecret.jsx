import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { soundFx } from "../utils/SoundManager";

export default function CursorSecret() {
  const [showSecret, setShowSecret] = useState(false);

  const handleClick = () => {
    soundFx.playUnwrap();
    setShowSecret(true);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className="fixed top-3 left-3 z-40 p-3 cursor-pointer opacity-60 hover:opacity-100 transition-opacity touch-target"
        title="Secret Bestie Sparkle 👀"
      >
        <Sparkles className="w-4 h-4 text-[#D4AF37]" />
      </div>

      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#080B09]/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setShowSecret(false)}
          >
            <div className="bg-[#102E25] border border-[#D4AF37]/45 p-6 rounded-3xl max-w-sm text-center text-[#F5F5ED] shadow-2xl">
              <p className="font-serif text-lg font-bold text-[#F5D98E] mb-2">
                You found a hidden bestie surprise! 👀✨
              </p>
              <p className="font-serif italic text-sm text-[#B7C9BC]">
                &ldquo;You notice every little detail—and that is one of a million reasons why having you as a best friend is the absolute best! 💚&rdquo;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
