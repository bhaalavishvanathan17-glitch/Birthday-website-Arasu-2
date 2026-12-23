import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Sparkles, PartyPopper } from "lucide-react";
import confetti from "canvas-confetti";
import { birthdayConfig } from "../config/birthdayConfig";

export default function BirthTime() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [celebrationState, setCelebrationState] = useState("countdown");
  const celebrationFiredRef = useRef(false);

  const triggerFireworks = () => {
    if (celebrationFiredRef.current) return;
    celebrationFiredRef.current = true;

    setCelebrationState("celebrating");
    const colors = ["#D4AF37", "#F5D98E", "#10B981", "#062C24", "#F5F5ED"];

    confetti({
      particleCount: 100,
      spread: 75,
      angle: 45,
      origin: { x: 0, y: 0.85 },
      colors: colors,
    });
    confetti({
      particleCount: 100,
      spread: 75,
      angle: 135,
      origin: { x: 1, y: 0.85 },
      colors: colors,
    });

    const burstIntervals = [300, 700, 1100, 1600, 2100, 2600, 3100];
    burstIntervals.forEach((delay, idx) => {
      setTimeout(() => {
        const xPos = idx % 2 === 0 ? Math.random() * 0.3 + 0.15 : Math.random() * 0.3 + 0.55;
        const yPos = Math.random() * 0.3 + 0.2;
        confetti({
          particleCount: 60,
          spread: 80,
          origin: { x: xPos, y: yPos },
          colors: colors,
          startVelocity: 25,
          gravity: 0.85,
          scalar: 1.1,
        });
      }, delay);
    });

    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 130,
        origin: { x: 0.5, y: 0.4 },
        colors: ["#D4AF37", "#F5D98E", "#10B981", "#F5F5ED"],
        startVelocity: 35,
        gravity: 0.9,
      });
    }, 1500);

    setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 180,
        origin: { x: 0.5, y: 0.1 },
        colors: ["#D4AF37", "#F5D98E", "#B48B22"],
        startVelocity: 15,
        gravity: 0.55,
        scalar: 0.8,
      });
    }, 3000);

    setTimeout(() => {
      setCelebrationState("completed");
    }, 4000);
  };

  useEffect(() => {
    const calculateTime = () => {
      const dateStr = birthdayConfig.birthdayDate || "2026-09-05";
      const timeStr = birthdayConfig.birthTime || "23:00:00";

      const targetDate = new Date(`${dateStr}T${timeStr}`);
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (!celebrationFiredRef.current) {
          celebrationFiredRef.current = true;
          setCelebrationState("completed");
        }
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
        setCelebrationState("countdown");
      }
    };

    calculateTime();
    const interval = setInterval(() => {
      const dateStr = birthdayConfig.birthdayDate || "2026-09-05";
      const timeStr = birthdayConfig.birthTime || "23:00:00";
      const targetDate = new Date(`${dateStr}T${timeStr}`);
      const diff = targetDate.getTime() - new Date().getTime();

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        triggerFireworks();
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="birth-time" className="py-14 sm:py-20 px-3 sm:px-4 relative flex flex-col items-center justify-center text-[#F5F5ED] overflow-hidden select-none">
      <div className="absolute inset-0 bg-radial-glow opacity-35 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl luxury-card rounded-3xl p-5 sm:p-8 md:p-12 relative text-center"
      >
        <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#080B09]/80 border border-[#D4AF37]/40 text-[#F5D98E] text-[10px] sm:text-xs font-mono uppercase tracking-widest mb-4">
          <Clock className="w-3.5 sm:w-4 h-3.5 sm:h-4 animate-spin text-[#D4AF37]" style={{ animationDuration: "12s" }} />
          <span>The Moment a Legend Was Born</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#F5D98E] via-[#F5F5ED] to-[#D4AF37] bg-clip-text text-transparent mb-2 sm:mb-3">
          Birthday Moment Countdown
        </h2>
        <p className="text-[#B7C9BC] text-xs sm:text-sm md:text-base max-w-xl mx-auto mb-6 sm:mb-10 font-serif italic px-2">
          &ldquo;Celebrating the exact moment my favourite bestie arrived in this world...&rdquo;
        </p>

        <AnimatePresence mode="wait">
          {celebrationState === "celebrating" && (
            <motion.div
              key="celebration"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0B3D2E]/80 via-[#102E25] to-[#0B3D2E]/80 border border-[#D4AF37]/60 shadow-[0_0_40px_rgba(212,175,55,0.3)] flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center relative z-10">
                <Sparkles className="w-9 h-9 text-[#F5D98E] animate-pulse" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-[#F5D98E] animate-pulse uppercase tracking-wider drop-shadow-lg">
                IT&apos;S YOUR MOMENT ✨
              </h3>
              <p className="text-[#F5F5ED] text-sm sm:text-base font-medium">
                Cheers to the day an amazing best friend was born! 🎉🎇
              </p>
            </motion.div>
          )}

          {celebrationState === "completed" && (
            <motion.div
              key="completed"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#080B09]/90 via-[#102E25] to-[#080B09]/90 border border-[#D4AF37]/50 shadow-2xl flex flex-col items-center space-y-3 sm:space-y-4"
            >
              <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#F5D98E] border border-[#D4AF37]/45 animate-pulse">
                <PartyPopper className="w-6 sm:w-8 h-6 sm:h-8 text-[#D4AF37]" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl md:text-4xl font-bold text-[#F5D98E]">
                TIME TO CELEBRATE, BESTIE! 💚
              </h3>
              <p className="text-[#F5F5ED] text-xs sm:text-sm md:text-base max-w-md leading-relaxed">
                {birthdayConfig.wishResponse}
              </p>
            </motion.div>
          )}

          {celebrationState === "countdown" && (
            <motion.div
              key="countdown"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 max-w-3xl mx-auto"
            >
              <div className="bg-[#080B09]/75 border border-[#D4AF37]/25 backdrop-blur-xl p-3.5 sm:p-5 md:p-6 rounded-2xl flex flex-col items-center shadow-lg">
                <span className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-[#F5F5ED] tracking-tight">
                  {String(timeLeft.days).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B7C9BC] mt-1 sm:mt-2 font-mono">Days</span>
              </div>

              <div className="bg-[#080B09]/75 border border-[#D4AF37]/25 backdrop-blur-xl p-3.5 sm:p-5 md:p-6 rounded-2xl flex flex-col items-center shadow-lg">
                <span className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-[#F5F5ED] tracking-tight">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B7C9BC] mt-1 sm:mt-2 font-mono">Hours</span>
              </div>

              <div className="bg-[#080B09]/75 border border-[#D4AF37]/25 backdrop-blur-xl p-3.5 sm:p-5 md:p-6 rounded-2xl flex flex-col items-center shadow-lg">
                <span className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-[#F5F5ED] tracking-tight">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B7C9BC] mt-1 sm:mt-2 font-mono">Minutes</span>
              </div>

              <div className="bg-[#080B09]/75 border border-[#D4AF37]/40 backdrop-blur-xl p-3.5 sm:p-5 md:p-6 rounded-2xl flex flex-col items-center shadow-lg">
                <span className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-[#F5D98E] tracking-tight">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D4AF37] mt-1 sm:mt-2 font-mono">Seconds</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#D4AF37]/20 flex items-center justify-center space-x-2 text-[11px] sm:text-xs text-[#B7C9BC]">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Target Time: {birthdayConfig.birthdayDate} at {birthdayConfig.birthTime}</span>
        </div>
      </motion.div>
    </section>
  );
}
