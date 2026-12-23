import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { soundFx } from "../utils/SoundManager";
import { achievementManager } from "../utils/AchievementManager";

export default function SecretNumber() {
  const [val, setVal] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);
  const target = birthdayConfig.secretPassword || birthdayConfig.secretNumber || "2105";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (val.trim() === target) {
      soundFx.playUnwrap();
      setUnlocked(true);
      setErrorMsg(false);
      achievementManager.unlock("secret_room", "Secret Vault Unlocked");
    } else {
      soundFx.playPop();
      setErrorMsg(true);
    }
  };

  return (
    <section className="py-16 px-4 max-w-xl mx-auto text-center" id="secret-number">
      <div className="luxury-card rounded-3xl p-6 relative">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D98E]">
          {unlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
        </div>

        <h2 className="font-serif text-2xl font-bold text-[#F5D98E] mb-2">
          Bestie Secret Vault 🔐
        </h2>
        <p className="text-[#B7C9BC] text-xs mb-5">
          Enter the secret passcode to unlock your hidden best-friend appreciation message!
        </p>

        {!unlocked ? (
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3">
            <div className="flex justify-center space-x-2">
              <input
                type="text"
                value={val}
                onChange={(e) => {
                  setVal(e.target.value);
                  setErrorMsg(false);
                }}
                placeholder="Enter passcode"
                className="px-4 py-2 rounded-full bg-[#080B09] border border-[#D4AF37]/40 text-[#F5F5ED] text-center font-mono text-sm w-40 focus:outline-none focus:border-[#F5D98E]"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D98E] text-[#080B09] font-sans text-xs font-bold cursor-pointer shine-btn"
              >
                Unlock
              </button>
            </div>
            {errorMsg && (
              <p className="text-xs text-[#F5D98E]/80 font-mono">
                Not quite! Try the 4-digit secret code 😉
              </p>
            )}
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-2xl bg-[#080B09]/75 border border-[#D4AF37]/35"
          >
            <p className="font-serif italic text-base text-[#F5F5ED] whitespace-pre-line leading-relaxed">
              {birthdayConfig.secretRoomContent}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
