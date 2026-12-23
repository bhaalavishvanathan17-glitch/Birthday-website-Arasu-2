import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function PolaroidStack() {
  const photos = birthdayConfig.gallery || [
    { url: "/Assets/1st photo Jan 5.jpg", caption: "First special snapshot ✨", date: "Memory #1" },
    { url: "/Assets/IMG_6012.jpg", caption: "Soda Pottii energy 💚", date: "Bestie Era" },
    { url: "/Assets/Snapchat-10584362.jpg", caption: "Good vibes & laughs 😊", date: "Core Memory" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextPhoto = () => {
    soundFx.playPop();
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const currentPhoto = photos[currentIndex];

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="polaroids">
      <div className="mb-8">
        <div className="inline-flex items-center space-x-1.5 bg-[#102E25] px-3.5 py-1 rounded-full text-xs font-mono text-[#F5D98E] border border-[#D4AF37]/40 mb-2">
          <span>Bestie Scrapbook 📸</span>
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#F5D98E]">
          Our Favourite Snapshots
        </h2>
        <p className="text-[#B7C9BC] text-xs mt-1">
          Tap the polaroid photo to flip through our memory stack!
        </p>
      </div>

      <div className="relative w-full h-[360px] md:h-[400px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.85, rotate: -8, opacity: 0 }}
            animate={{ scale: 1, rotate: (currentIndex % 2 === 0 ? 3 : -3), opacity: 1 }}
            exit={{ scale: 0.85, x: 100, rotate: 15, opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleNextPhoto}
            className="w-[260px] md:w-[300px] bg-[#FAF7EE] p-4 pb-6 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] border border-[#D4AF37]/50 text-[#062C24] cursor-pointer transform hover:scale-105 transition-transform relative select-none"
          >
            {/* Gold washi tape sticker top decoration */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#D4AF37]/75 backdrop-blur-sm border border-[#F5D98E]/60 rotate-1 shadow-sm" />

            {/* Sparkle star corner decoration */}
            <div className="absolute top-2 right-2 text-[#D4AF37]">
              <Sparkles className="w-5 h-5" />
            </div>

            {/* Photo frame — natural aspect ratio */}
            <div className="w-full rounded-lg overflow-hidden bg-[#080B09]/10 border border-[#D4AF37]/30 shadow-inner mb-4">
              <img
                src={currentPhoto.url}
                alt={currentPhoto.caption}
                className="w-full h-auto block"
              />
            </div>

            {/* Handwritten Caption */}
            <div className="flex flex-col items-center">
              <span className="font-handwriting text-xl font-bold text-[#062C24]">
                &ldquo;{currentPhoto.caption}&rdquo;
              </span>
              <span className="font-mono text-[10px] text-[#0B3D2E]/80 uppercase tracking-widest mt-1">
                {currentPhoto.date || "Memory"}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={handleNextPhoto}
        className="mt-4 px-6 py-2.5 rounded-full bg-[#102E25] text-[#F5D98E] text-xs font-mono inline-flex items-center space-x-1.5 border border-[#D4AF37]/35 hover:bg-[#0B3D2E] cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Next Polaroid ({currentIndex + 1}/{photos.length})</span>
      </button>
    </section>
  );
}
