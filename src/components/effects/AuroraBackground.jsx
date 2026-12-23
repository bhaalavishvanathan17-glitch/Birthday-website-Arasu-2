import React from "react";
import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-45">
      <motion.div
        animate={{
          x: [-100, 100, -100],
          y: [-50, 100, -50],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#0B3D2E]/80 via-emerald-600/25 to-transparent blur-[120px]"
      />
      <motion.div
        animate={{
          x: [100, -100, 100],
          y: [100, -50, 100],
          scale: [1.2, 1, 1.2]
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] rounded-full bg-gradient-to-br from-[#062C24]/80 via-[#080B09] to-[#D4AF37]/20 blur-[140px]"
      />
    </div>
  );
}
