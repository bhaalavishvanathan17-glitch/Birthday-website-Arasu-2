import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { birthdayConfig } from "../config/birthdayConfig";

export default function ChatOpening({ onComplete }) {
  const [messages, setMessages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isDone, setIsDone] = useState(false);
  const [imageError, setImageError] = useState(false);

  const chatContainerRef = useRef(null);

  const profileName = birthdayConfig.profileName || "Arasu";
  const profileImage = birthdayConfig.profileImage || "/Assets/1st photo Jan 5.jpg";

  const chatList = birthdayConfig.chatMessages || [
    { sender: "them", text: "Hey Soda Pottii... ✨", delay: 800 },
    { sender: "them", text: "Guess what day it is?", delay: 1600 },
    { sender: "them", text: "Someone truly iconic has a birthday today!", delay: 2400 },
    { sender: "them", text: "Obviously, it's YOU, Harini! 🎉", delay: 3200 },
    { sender: "them", text: "I built a special birthday surprise just for you...", delay: 4000 },
    { sender: "them", text: "Ready to unwrap it, Bestie? 💚", delay: 4800 }
  ];

  // Auto-scroll chat container to bottom when messages or typing status updates
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isTyping]);

  // StrictMode-safe sequential message loop
  useEffect(() => {
    if (currentIndex >= chatList.length) {
      setIsTyping(false);
      setIsDone(true);
      return;
    }

    setIsTyping(true);

    const typingDuration = 900;
    const typingTimer = setTimeout(() => {
      const currentMsg = chatList[currentIndex];

      setMessages((prev) => {
        if (prev.some((m) => m.text === currentMsg.text)) return prev;
        return [...prev, currentMsg];
      });

      setIsTyping(false);

      const nextTimer = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 550);

      return () => clearTimeout(nextTimer);
    }, typingDuration);

    return () => {
      clearTimeout(typingTimer);
    };
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#080B09] via-[#062C24] to-[#0B3D2E] flex flex-col items-center justify-center p-4 relative overflow-hidden text-[#F5F5ED]">
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-radial-glow opacity-50 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[#080B09]/80 backdrop-blur-2xl border border-[#D4AF37]/30 rounded-3xl p-6 shadow-[0_25px_60px_rgba(0,0,0,0.65)] flex flex-col h-[540px] relative z-10"
      >
        {/* Chat Header */}
        <div className="flex items-center space-x-3 pb-4 border-b border-[#D4AF37]/20">
          <div className="relative">
            {!imageError ? (
              <img
                src={profileImage}
                alt={profileName}
                onError={() => setImageError(true)}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37]/70 shadow-md"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F5D98E] flex items-center justify-center text-[#080B09] font-bold text-base shadow-md border-2 border-[#F5D98E]/60">
                AR
              </div>
            )}
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#080B09]" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F5D98E]">{profileName}</h3>
            <p className="text-xs text-[#B7C9BC] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
              <span>Bestie online & typing...</span>
            </p>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto py-4 space-y-3 px-1 custom-scrollbar">
          {messages.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-start"
            >
              <div className="bg-gradient-to-r from-[#102E25] to-[#0B3D2E] text-[#F5F5ED] px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[85%] text-sm leading-relaxed border border-[#D4AF37]/25 shadow-md">
                {m.text}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-1.5 bg-[#102E25]/80 border border-[#D4AF37]/20 px-4 py-3 rounded-2xl rounded-tl-sm w-16"
            >
              <span className="w-2 h-2 bg-[#F5D98E] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 bg-[#F5D98E] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 bg-[#F5D98E] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </motion.div>
          )}
        </div>

        {/* Chat Action Footer */}
        <div className="pt-3 border-t border-[#D4AF37]/20 flex justify-center">
          <AnimatePresence>
            {isDone && (
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onComplete}
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-[#D4AF37] text-[#080B09] font-semibold text-base shadow-[0_0_25px_rgba(212,175,55,0.35)] flex items-center justify-center space-x-2 border border-[#F5D98E]/60 cursor-pointer shine-btn"
              >
                <span>Yes, I'm ready! ✨💚</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
