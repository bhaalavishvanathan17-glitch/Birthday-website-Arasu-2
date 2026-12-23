import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

const floatingDecor = ["✨", "🌟", "🦋", "🎈", "💚", "🌼"];

export default function SurpriseOpener({ onOpen }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#080B09] via-[#062C24] to-[#0B3D2E] flex flex-col items-center justify-center p-4 relative overflow-hidden text-[#F5F5ED]">
      {/* Background Floating Friendship Elements */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-[#F5D98E]/25 text-2xl pointer-events-none"
          initial={{
            x: ((i * 83) % 90) + "vw",
            y: ((i * 67) % 90) + "vh",
            scale: 0.7 + (i % 3) * 0.2,
          }}
          animate={{
            y: [0, -60, 0],
            rotate: [0, 20, -20, 0],
            opacity: [0.2, 0.55, 0.2],
          }}
          transition={{
            duration: 6 + (i % 5),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {floatingDecor[i % floatingDecor.length]}
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-lg w-full luxury-card rounded-3xl p-8 text-center relative z-10"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 4, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(212,175,55,0.4)] border border-[#F5F5ED]/40"
        >
          🎁
        </motion.div>

        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#F5D98E] mb-3 leading-tight">
          A Special Birthday Surprise
        </h1>
        <p className="text-[#B7C9BC] text-sm md:text-base mb-8 max-w-sm mx-auto leading-relaxed">
          I put together this entire digital celebration for you, {birthdayConfig.birthdayPerson || "Harini"} ({birthdayConfig.specialNickname || "Soda Pottii ✨"}). Ready to unwrap your birthday surprise?
        </p>

        <motion.button
          whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(212, 175, 55, 0.45)" }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpen}
          className="w-full py-4 px-8 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] text-[#080B09] font-semibold text-base sm:text-lg shadow-xl flex items-center justify-center space-x-3 group border border-[#F5F5ED]/40 cursor-pointer shine-btn"
        >
          <Sparkles className="w-5 h-5 text-[#062C24] group-hover:rotate-12 transition-transform" />
          <span>Open Your Birthday Surprise ✨</span>
          <Star className="w-5 h-5 text-[#062C24] fill-[#062C24] group-hover:scale-110 transition-transform" />
        </motion.button>
      </motion.div>
    </div>
  );
}
