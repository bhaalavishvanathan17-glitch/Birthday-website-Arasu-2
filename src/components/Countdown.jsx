import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Gift } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isArrived: false,
  });

  useEffect(() => {
    const targetString = `${birthdayConfig.birthdayDate}T00:00:00+05:30`;
    const targetTime = Date.parse(targetString);

    const calculateTime = () => {
      const now = Date.now();
      const difference = targetTime - now;

      if (difference <= 0) {
        setTimeLeft((prev) => ({ ...prev, isArrived: true }));
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        isArrived: false,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-[#080B09] to-[#062C24] flex flex-col items-center justify-center px-6 select-none relative overflow-hidden">
      <div className="absolute top-1/2 left-10 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-xl w-full text-center relative z-10">
        <AnimatePresence mode="wait">
          {timeLeft.isArrived ? (
            <motion.div
              key="celebration"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.8 }}
              className="luxury-card p-8 rounded-3xl flex flex-col items-center gap-4"
            >
              <div className="w-16 h-16 bg-[#D4AF37]/20 border border-[#D4AF37]/40 rounded-full flex items-center justify-center text-[#F5D98E] animate-bounce">
                <Gift className="w-8 h-8" />
              </div>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#F5D98E]">
                Today is the day! 🎉💚
              </h2>
              <p className="font-inter text-[#B7C9BC] leading-relaxed">
                Happy Birthday, {birthdayConfig.birthdayPerson}! Wishing my favourite bestie a day full of endless laughs and celebrations!
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex items-center gap-2 text-[#F5D98E] font-poppins text-xs font-semibold uppercase tracking-widest bg-[#102E25] border border-[#D4AF37]/35 px-4 py-1.5 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                Counting down to your birthday...
              </div>

              <div className="flex justify-center gap-3 md:gap-4 w-full">
                {timeBlocks.map((block) => (
                  <div
                    key={block.label}
                    className="w-16 h-20 md:w-20 md:h-24 bg-[#102E25]/85 backdrop-blur-md rounded-2xl shadow-sm border border-[#D4AF37]/30 flex flex-col items-center justify-center relative overflow-hidden"
                  >
                    <div className="absolute top-0 inset-x-0 h-1/2 bg-white/5 border-b border-[#D4AF37]/15" />

                    <motion.span
                      key={block.value}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="font-poppins text-2xl md:text-3xl font-bold text-[#F5D98E] relative z-10"
                    >
                      {String(block.value).padStart(2, "0")}
                    </motion.span>

                    <span className="font-inter text-[9px] md:text-[10px] text-[#B7C9BC] uppercase tracking-widest mt-1 font-medium relative z-10">
                      {block.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
