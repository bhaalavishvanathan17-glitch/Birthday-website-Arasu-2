import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { soundFx } from "../utils/SoundManager";

export default function SoundToggle() {
  const [isEnabled, setIsEnabled] = useState(true);

  const handleToggle = () => {
    const newState = soundFx.toggle();
    setIsEnabled(newState);
    if (newState) soundFx.playPop();
  };

  return (
    <button
      onClick={handleToggle}
      aria-label={isEnabled ? "Disable UI Sound Effects" : "Enable UI Sound Effects"}
      className="fixed bottom-6 left-6 z-40 p-2.5 rounded-full bg-[#102E25]/85 backdrop-blur-xl border border-[#D4AF37]/35 text-[#F5D98E] hover:text-[#F5F5ED] shadow-xl hover:scale-105 cursor-pointer focus:outline-none"
    >
      {isEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#B7C9BC]" />}
    </button>
  );
}
