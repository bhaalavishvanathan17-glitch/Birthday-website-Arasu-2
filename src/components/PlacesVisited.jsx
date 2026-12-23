import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function PlacesVisited() {
  const [activePlace, setActivePlace] = useState(null);
  const places = birthdayConfig.placesVisited || [];

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto" id="places">
      <div className="text-center mb-10">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F5D98E] mb-2 flex items-center justify-center space-x-2">
          <MapPin className="w-8 h-8 text-[#D4AF37]" />
          <span>Places That Hold Our Memories 🌍</span>
        </h2>
        <p className="text-[#B7C9BC] text-sm max-w-md mx-auto">
          Tap any golden pin on the map to unlock the bestie memory we made there!
        </p>
      </div>

      {/* Map Board Interface */}
      <div className="relative w-full h-[380px] md:h-[440px] bg-gradient-to-tr from-[#080B09] via-[#0B3D2E] to-[#062C24] rounded-3xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl p-4 flex items-center justify-center">
        {/* Decorative Golden Grid Lines */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:18px_18px]" />

        {/* Location Pins */}
        {places.map((place) => (
          <motion.button
            key={place.id}
            style={{ top: `${place.coords.y}%`, left: `${place.coords.x}%` }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
            whileHover={{ scale: 1.25 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActivePlace(place)}
          >
            <div className="flex flex-col items-center group">
              <div className="p-2.5 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] text-[#080B09] shadow-[0_0_16px_#D4AF37] border-2 border-[#F5F5ED] animate-bounce">
                <MapPin className="w-5 h-5 fill-[#080B09] text-[#D4AF37]" />
              </div>
              <span className="mt-1 text-xs font-bold text-[#F5D98E] bg-[#080B09]/90 px-2.5 py-1 rounded-full border border-[#D4AF37]/40 whitespace-nowrap shadow-md">
                {place.name}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Location Detail Modal */}
      <AnimatePresence>
        {activePlace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#080B09]/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setActivePlace(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="luxury-card rounded-3xl p-6 max-w-sm w-full text-center relative shadow-2xl text-[#F5F5ED]"
            >
              <button
                onClick={() => setActivePlace(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#080B09]/70 text-[#F5D98E] hover:bg-[#0B3D2E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D98E]">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5D98E] mb-1">
                {activePlace.name}
              </h3>
              <p className="text-xs text-[#D4AF37] font-mono mb-4">{activePlace.date}</p>

              {activePlace.image && (
                <div className="w-full rounded-xl overflow-hidden mb-4 border border-[#D4AF37]/25 shadow-md bg-[#080B09]/40">
                  <img
                    src={activePlace.image}
                    alt={activePlace.name}
                    className="w-full h-auto block"
                  />
                </div>
              )}

              <p className="text-sm text-[#B7C9BC] leading-relaxed font-sans">
                &ldquo;{activePlace.memory}&rdquo;
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
