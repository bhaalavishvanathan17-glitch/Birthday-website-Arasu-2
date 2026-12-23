import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smile, Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function MoodMessages() {
  const [activeMood, setActiveMood] = useState(null);
  const moodData = birthdayConfig.moods || {};

  const moodsList = [
    { id: "happy", label: "Happy", emoji: "😊" },
    { id: "sad", label: "Sad", emoji: "🥺" },
    { id: "tired", label: "Tired", emoji: "😴" },
    { id: "angry", label: "Angry", emoji: "😤" },
    { id: "missing", label: "Missing", emoji: "🫂" },
    { id: "peaceful", label: "Peaceful", emoji: "😌" }
  ];

  return (
    <section className="py-16 px-4 max-w-2xl mx-auto text-center" id="moods">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold text-[#F5D98E] mb-2 flex items-center justify-center space-x-2">
          <Smile className="w-7 h-7 text-[#D4AF37]" />
          <span>How Are You Feeling Today?</span>
        </h2>
        <p className="text-[#B7C9BC] text-sm max-w-md mx-auto">
          Tap your mood to read a supportive bestie note written just for right now.
        </p>
      </div>

      {/* Mood Buttons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
        {moodsList.map((m) => (
          <motion.button
            key={m.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveMood(m.id)}
            className={`p-4 rounded-2xl border flex flex-col items-center justify-center space-y-1 transition-all cursor-pointer ${
              activeMood === m.id
                ? "bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] text-[#080B09] border-[#F5F5ED] shadow-lg shadow-[#D4AF37]/25 font-semibold"
                : "bg-[#102E25]/80 backdrop-blur-md text-[#F5F5ED] border-[#D4AF37]/25 hover:border-[#D4AF37]/50 hover:bg-[#0B3D2E]"
            }`}
          >
            <span className="text-3xl">{m.emoji}</span>
            <span className="text-sm font-medium">{m.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Mood Message Card */}
      <AnimatePresence mode="wait">
        {activeMood && (
          <motion.div
            key={activeMood}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="p-6 rounded-3xl luxury-card text-[#F5F5ED] text-left relative"
          >
            <div className="flex items-center space-x-2 mb-3 text-[#F5D98E] font-bold text-sm">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>For when you feel {moodsList.find((m) => m.id === activeMood)?.label.toLowerCase()}...</span>
            </div>
            <p className="text-sm md:text-base leading-relaxed font-sans text-[#F5F5ED]">
              &ldquo;{moodData[activeMood] || "Remember your bestie is always right here in your corner! 💚"}&rdquo;
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
