import React, { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { name: "Surprise", href: "#home" },
    { name: "Countdown", href: "#birth-time" },
    { name: "Gallery", href: "#memories" },
    { name: "Bestie Vibe", href: "#reasons" },
    { name: "Quiz", href: "#quiz" },
    { name: "Letter", href: "#letter" },
    { name: "Bucket List", href: "#bucket-list" },
    { name: "Finale", href: "#final-question" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href.replace("#", ""));
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-5xl"
      >
        <div className="bg-[#080B09]/85 backdrop-blur-xl border border-[#D4AF37]/30 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full flex items-center justify-between shadow-[0_10px_35px_rgba(0,0,0,0.6)] relative overflow-hidden">
          {/* Scroll progress bar */}
          <div
            className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[#D4AF37] via-[#F5D98E] to-emerald-400 transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />

          {/* Logo / Sparkle */}
          <button
            onClick={() => scrollToSection("#home")}
            className="flex items-center space-x-2 cursor-pointer text-[#F5D98E] hover:text-[#F5F5ED] transition focus:outline-none touch-target"
          >
            <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37] animate-pulse" />
            <span className="font-serif font-bold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-[#F5D98E] truncate max-w-[175px] sm:max-w-none">
              Soda Pottii 💚
            </span>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium transition-all cursor-pointer focus:outline-none ${
                    isActive
                      ? "bg-[#D4AF37] text-[#080B09] shadow-md shadow-[#D4AF37]/25 font-semibold"
                      : "text-[#B7C9BC] hover:bg-[#102E25] hover:text-[#F5F5ED]"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 text-[#F5D98E] hover:text-[#F5F5ED] rounded-full hover:bg-[#102E25] cursor-pointer focus:outline-none touch-target"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#062C24]/95 backdrop-blur-2xl z-30 flex flex-col items-center justify-center space-y-4 p-6"
          >
            {navItems.map((item, index) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => scrollToSection(item.href)}
                  className={`text-lg sm:text-xl font-serif font-medium transition-all cursor-pointer focus:outline-none py-2 px-6 rounded-full touch-target ${
                    isActive
                      ? "text-[#F5D98E] scale-105 font-bold bg-[#102E25] border border-[#D4AF37]/40"
                      : "text-[#F5F5ED] hover:text-[#F5D98E]"
                  }`}
                >
                  {item.name}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
