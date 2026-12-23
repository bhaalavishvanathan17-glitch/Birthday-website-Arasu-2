import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function ThenNowSlider() {
  const data = birthdayConfig.thenNow || {
    thenImage: "/images/memory1.svg",
    nowImage: "/images/memory4.svg",
    thenLabel: "THEN",
    nowLabel: "NOW",
    caption: "Different days, different versions of us, but one beautiful friendship that keeps creating memories."
  };

  return (
    <section className="py-14 sm:py-16 px-4 max-w-4xl mx-auto select-none" id="then-now">
      <div className="text-center mb-8 sm:mb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 text-[#F5D98E] font-mono text-[11px] sm:text-xs uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/40 px-4 py-1.5 rounded-full mb-3"
        >
          <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
          <span>Then &amp; Now</span>
        </motion.div>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#F5D98E] mb-2">
          From Strangers to Besties
        </h2>
        <p className="text-[#B7C9BC] text-xs sm:text-sm px-2 max-w-md mx-auto">
          Look how far our friendship has come—same chaotic laughs, even stronger bond.
        </p>
      </div>

      <div className="luxury-card rounded-3xl p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {/* THEN */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center justify-center">
              <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#F5F5ED] bg-[#080B09]/85 border border-[#D4AF37]/35 px-4 py-1 rounded-full">
                {data.thenLabel || "THEN"}
              </span>
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/25 bg-[#080B09]/40 shadow-lg">
              <img
                src={data.thenImage}
                alt="Then memory"
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </motion.div>

          {/* NOW */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center justify-center">
              <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#080B09] bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] border border-[#F5F5ED]/40 px-4 py-1 rounded-full">
                {data.nowLabel || "NOW"}
              </span>
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[#080B09]/40 shadow-lg">
              <img
                src={data.nowImage}
                alt="Now memory"
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </motion.div>
        </div>

        {/* Caption */}
        <p className="mt-5 sm:mt-6 text-center text-xs sm:text-sm font-serif italic text-[#F5D98E] px-2 border-t border-[#D4AF37]/20 pt-5">
          &ldquo;{data.caption}&rdquo;
        </p>
      </div>
    </section>
  );
}
