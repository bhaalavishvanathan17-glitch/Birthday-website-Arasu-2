import React, { useState } from "react";
import { motion } from "framer-motion";
import { soundFx } from "../utils/SoundManager";

export default function VirtualHug() {
  const [hugged, setHugged] = useState(false);

  const handleHug = () => {
    soundFx.playUnwrap();
    setHugged(true);
    setTimeout(() => setHugged(false), 3000);
  };

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="virtual-hug">
      <div className="luxury-card rounded-3xl p-6 relative">
        <h2 className="font-serif text-2xl font-bold text-[#F5D98E] mb-2">
          Need a Bestie Hug? 🤗
        </h2>
        <p className="text-[#B7C9BC] text-xs mb-6">
          Tap below whenever you need an instant best-friend hype-up and hug!
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleHug}
          className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] flex items-center justify-center text-4xl shadow-[0_0_25px_rgba(212,175,55,0.4)] border border-[#F5F5ED]/40 cursor-pointer"
        >
          {hugged ? "🤗" : "🫂"}
        </motion.button>

        {hugged && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
            <p className="font-serif text-lg font-bold text-[#F5F5ED]">
              Sending you the biggest bestie hug ever! Always in your corner! 💚✨
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
