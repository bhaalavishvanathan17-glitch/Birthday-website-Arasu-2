import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function MemoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const photos = birthdayConfig.gallery || [];

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section id="memories" className="py-16 sm:py-24 bg-gradient-to-b from-[#080B09] via-[#062C24] to-[#0B3D2E] text-[#F5F5ED] relative overflow-hidden select-none px-4 sm:px-6">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#F5D98E] font-mono text-[11px] sm:text-xs uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/40 px-4 py-1.5 rounded-full mb-3 shadow-md"
          >
            <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
            <span>Friendship Gallery</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#F5D98E] via-[#F5F5ED] to-[#D4AF37] bg-clip-text text-transparent"
          >
            Little Moments, Big Memories 📸
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#B7C9BC] text-xs sm:text-sm max-w-md mx-auto mt-2 font-serif italic"
          >
            &ldquo;A collection of our funniest, sweetest, and most unforgettable bestie moments.&rdquo;
          </motion.p>
        </div>

        {/* Masonry Gallery — natural aspect ratio preserved */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.035, 0.25) }}
              onClick={() => setSelectedIndex(index)}
              className="break-inside-avoid mb-5 group cursor-pointer rounded-2xl overflow-hidden bg-[#102E25]/75 backdrop-blur-md border border-[#D4AF37]/20 p-2.5 hover:border-[#D4AF37]/60 hover:shadow-[0_0_28px_rgba(212,175,55,0.18)] hover:bg-[#102E25] transition-all duration-300"
            >
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-[#062C24]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/95 flex items-center justify-center shadow-lg border border-[#F5F5ED]/30">
                    <Sparkles className="w-4 h-4 text-[#080B09]" />
                  </div>
                </div>
              </div>

              <div className="pt-2.5 px-0.5 flex justify-between items-center gap-2">
                <span className="font-serif text-xs sm:text-sm font-semibold text-[#F5F5ED] leading-tight flex-1 min-w-0 truncate">
                  {photo.caption}
                </span>
                <span className="font-mono text-[9px] text-[#F5D98E] bg-[#080B09]/80 border border-[#D4AF37]/30 px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 whitespace-nowrap">
                  {photo.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080B09]/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            <div className="absolute inset-0" onClick={() => setSelectedIndex(null)} />

            <button
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#102E25]/85 hover:bg-[#0B3D2E] flex items-center justify-center text-[#F5D98E] border border-[#D4AF37]/35 cursor-pointer focus:outline-none transition z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#102E25]/85 hover:bg-[#0B3D2E] flex items-center justify-center text-[#F5D98E] border border-[#D4AF37]/35 cursor-pointer focus:outline-none transition z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setSelectedIndex(null)}
              aria-label="Close"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 rounded-full bg-[#102E25]/85 hover:bg-[#0B3D2E] flex items-center justify-center text-[#F5D98E] border border-[#D4AF37]/35 cursor-pointer focus:outline-none transition z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative z-10 flex flex-col items-center gap-3 max-w-3xl w-full max-h-[90vh]"
            >
              <div className="w-full flex items-center justify-center overflow-hidden rounded-2xl bg-[#080B09]/60 border border-[#D4AF37]/25 p-2">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 w-full px-1">
                <div className="text-center sm:text-left">
                  <p className="font-serif text-sm sm:text-base md:text-lg font-bold text-[#F5D98E]">
                    {selectedPhoto.caption}
                  </p>
                  <p className="font-mono text-xs text-[#B7C9BC] mt-0.5">
                    Captured on {selectedPhoto.date}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[#F5D98E] text-xs font-mono bg-[#102E25] border border-[#D4AF37]/35 px-3 py-1 rounded-full shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{selectedIndex + 1} / {photos.length}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
