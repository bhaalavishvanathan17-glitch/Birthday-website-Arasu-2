import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function ThingsNeverSaid() {
  const list = birthdayConfig.thingsNeverSaid || [];

  return (
    <section className="py-16 px-4 max-w-2xl mx-auto text-center" id="never-said">
      <div className="mb-6">
        <h2 className="font-serif text-3xl font-bold text-[#F5D98E] mb-2 flex items-center justify-center space-x-2">
          <Sparkles className="w-7 h-7 text-[#D4AF37]" />
          <span>Things I Don&apos;t Say Often</span>
        </h2>
        <p className="text-[#B7C9BC] text-sm">
          Real appreciation from your bestie, written down for once...
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {list.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.03 }}
            className="p-5 rounded-3xl luxury-card text-left font-serif italic text-[#F5F5ED] text-sm leading-relaxed"
          >
            &ldquo;{item}&rdquo;
          </motion.div>
        ))}
      </div>
    </section>
  );
}
