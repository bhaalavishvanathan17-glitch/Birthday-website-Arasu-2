import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { achievementManager } from "../utils/AchievementManager";
import PolaroidStack from "./PolaroidStack";

export default function OurStory() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.25 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 15 } }
  };

  return (
    <section
      id="our-story"
      onMouseEnter={() => achievementManager.unlock("first_memory", "First Memory Explorer")}
      className="py-16 sm:py-24 bg-gradient-to-b from-[#0B3D2E] via-[#062C24] to-[#080B09] text-[#F5F5ED] relative overflow-hidden select-none px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#F5D98E] font-mono text-[11px] sm:text-xs uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/40 px-3.5 py-1.5 rounded-full mb-3 shadow-md"
          >
            <span>Friendship Chapters</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#F5D98E] via-[#F5F5ED] to-[#D4AF37] bg-clip-text text-transparent"
          >
            Our Friendship Journey ✨
          </motion.h2>
        </div>

        {/* Polaroid Scrapbook Stack */}
        <PolaroidStack />

        {/* Timeline Title Divider */}
        <div className="my-12 sm:my-16 text-center">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent max-w-xl mx-auto mb-6 sm:mb-8" />
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F5D98E]">
            Timeline of Our Best Memories 📅
          </h3>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onViewportEnter={() => achievementManager.unlock("first_memory", "First Memory Explorer")}
          className="flex flex-col gap-10 sm:gap-16 md:gap-24 relative"
        >
          {/* Vertical timeline line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#D4AF37] via-[#F5D98E] to-[#0B3D2E] z-0" />

          {(birthdayConfig.memories || []).map((memory, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex flex-col md:flex-row items-start justify-between w-full relative z-10 pl-10 md:pl-0 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Golden Star Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] border-4 border-[#062C24] flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.5)] z-10">
                  <Sparkles className="w-3 h-3 text-[#080B09]" />
                </div>

                <div className="w-full md:w-[45%]">
                  <div className="luxury-card p-4 sm:p-5 rounded-3xl flex flex-col gap-3 hover:border-[#D4AF37]/50 transition-colors">
                    {/* Date badge */}
                    <span className="self-start bg-[#080B09]/90 text-[#F5D98E] font-mono text-[10px] font-bold tracking-widest px-3 py-1 rounded-full border border-[#D4AF37]/40">
                      {memory.date}
                    </span>

                    {/* Full aspect-ratio photo */}
                    <div className="w-full rounded-2xl overflow-hidden border border-[#D4AF37]/20 bg-[#080B09]/40">
                      <img
                        src={memory.image}
                        alt={memory.title}
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-serif font-bold text-lg sm:text-xl text-[#F5D98E]">
                        {memory.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#B7C9BC] leading-relaxed">
                        {memory.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Spacer for opposite side on desktop */}
                <div className="w-full md:w-[45%] hidden md:block" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
