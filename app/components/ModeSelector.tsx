"use client";

import { useState } from "react";

interface Mode {
  name: string;
  label: string;
  icon: string;
  description: string;
}

const MODES: Mode[] = [
  { name: "cosmos", label: "Cosmos", icon: "✦", description: "Drifting particles form constellations" },
  { name: "vortex", label: "Vortex", icon: "◎", description: "Swirling gravitational pull" },
  { name: "wave", label: "Wave", icon: "〰", description: "Flowing wave field dynamics" },
  { name: "fireworks", label: "Burst", icon: "✸", description: "Explosive particle bursts" },
];

interface ModeSelectorProps {
  onModeChange: (mode: string) => void;
  currentMode: string;
}

export default function ModeSelector({ onModeChange, currentMode }: ModeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20">
      <div className="glass rounded-2xl px-2 py-2 glow flex items-center gap-1">
        {MODES.map((mode) => (
          <button
            key={mode.name}
            onClick={() => {
              onModeChange(mode.name);
              setIsOpen(false);
            }}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            className={`relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer group ${
              currentMode === mode.name
                ? "bg-white/10 text-white shadow-lg shadow-purple-500/10"
                : "text-white/40 hover:text-white/70 hover:bg-white/5"
            }`}
          >
            <span className="mr-1.5">{mode.icon}</span>
            <span>{mode.label}</span>
            {isOpen && (
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 text-xs text-white/60 bg-black/80 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {mode.description}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
