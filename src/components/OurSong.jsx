import React from "react";
import { motion } from "framer-motion";
import { Music, Play, Pause } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function OurSong({ isPlaying, setIsPlaying, hasMusic, audioRef }) {
  const songData = birthdayConfig.ourSongSection || {};

  const togglePlay = () => {
    if (!audioRef || !audioRef.current || !hasMusic) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Play blocked:", err));
    }
  };

  return (
    <section id="our-song" className="py-24 bg-gradient-to-b from-[#0B3D2E] via-[#062C24] to-[#080B09] text-[#F5F5ED] relative overflow-hidden select-none px-6">
      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#F5D98E] font-mono text-xs uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/40 px-4 py-1.5 rounded-full mb-3 shadow-md"
          >
            <span>Friendship Soundtrack</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#F5D98E] via-[#F5F5ED] to-[#D4AF37] bg-clip-text text-transparent"
          >
            {songData.title || "Our Friendship Playlist 🎵"}
          </motion.h2>
          <p className="font-sans text-sm text-[#B7C9BC] mt-2">
            {songData.subtitle}
          </p>
        </div>

        <div className="luxury-card p-8 rounded-3xl flex flex-col items-center gap-6">
          <div
            className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] flex items-center justify-center text-[#080B09] shadow-[0_0_25px_rgba(212,175,55,0.4)] animate-spin border-2 border-[#F5F5ED]/40"
            style={{ animationDuration: "10s", animationPlayState: isPlaying ? "running" : "paused" }}
          >
            <Music className="w-10 h-10" />
          </div>

          <p className="font-serif italic text-base md:text-lg text-[#F5F5ED] max-w-lg leading-relaxed">
            &ldquo;{songData.explanation}&rdquo;
          </p>

          {songData.memory && (
            <p className="font-mono text-xs text-[#F5D98E] bg-[#080B09]/75 px-4 py-2 rounded-full border border-[#D4AF37]/35">
              🎵 {songData.memory}
            </p>
          )}

          {hasMusic && (
            <button
              onClick={togglePlay}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] font-serif font-bold text-sm shadow-xl flex items-center gap-2 cursor-pointer transition hover:scale-105 shine-btn"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-[#080B09]" /> : <Play className="w-4 h-4 fill-[#080B09] ml-0.5" />}
              <span>{isPlaying ? "Pause Playlist" : "Play Friendship Track"}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
