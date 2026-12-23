import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X, Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";

export default function OpenWhen() {
  const [selectedNote, setSelectedNote] = useState(null);
  const notes = birthdayConfig.openWhenMessages || [];

  const handleOpenEnvelope = (n) => {
    soundFx.playPop();
    setSelectedNote(n);
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto" id="open-when">
      <div className="text-center mb-10">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F5D98E] mb-2 flex items-center justify-center space-x-2">
          <Mail className="w-8 h-8 text-[#D4AF37]" />
          <span>Open When You Need Your Bestie 💌</span>
        </h2>
        <p className="text-[#B7C9BC] text-sm max-w-md mx-auto">
          Little virtual bestie letters for whenever you need comfort, a pep talk, or a good laugh.
        </p>
      </div>

      {/* Envelopes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {notes.map((n) => (
          <motion.button
            key={n.id || n.title}
            whileHover={{ scale: 1.04, y: -5 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleOpenEnvelope(n)}
            className="p-6 rounded-3xl luxury-card flex flex-col items-center justify-center text-center group cursor-pointer hover:border-[#D4AF37]/60 relative overflow-hidden"
          >
            {/* Gold seal corner graphic */}
            <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] flex items-center justify-center text-[#080B09] text-[10px] font-bold shadow">
              ✨
            </div>

            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] flex items-center justify-center text-3xl mb-3 shadow-lg group-hover:rotate-6 transition-transform">
              💌
            </div>
            <h3 className="font-serif text-base font-bold text-[#F5F5ED] group-hover:text-[#F5D98E] transition-colors">
              {n.title}
            </h3>
          </motion.button>
        ))}
      </div>

      {/* Envelope Stationery Modal */}
      <AnimatePresence>
        {selectedNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#080B09]/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedNote(null)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 30, rotateX: 15 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="stationery-paper rounded-3xl p-8 max-w-md w-full text-center relative shadow-2xl select-none"
            >
              <button
                onClick={() => setSelectedNote(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#062C24]/10 text-[#062C24] hover:bg-[#062C24]/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-[#062C24] text-[#F5D98E] flex items-center justify-center shadow-inner border border-[#D4AF37]/50">
                <Sparkles className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-xl font-bold text-[#062C24] mb-3 border-b border-[#D4AF37]/40 pb-2">
                {selectedNote.title}
              </h3>

              <p className="font-handwriting text-xl text-[#0B3D2E] leading-relaxed italic">
                &ldquo;{selectedNote.body}&rdquo;
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
