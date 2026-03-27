"use client";

import ParticleCanvas from "./components/ParticleCanvas";
import StatsOverlay from "./components/StatsOverlay";

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <ParticleCanvas />

      {/* Hero overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full pointer-events-none select-none">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-gradient animate-float">
            Particle Cosmos
          </h1>
        </div>
        <p className="mt-6 text-lg md:text-xl text-white/30 animate-fade-in-delay-1 max-w-md text-center">
          Move your mouse to interact with the particle field.
          Each particle responds to your presence.
        </p>
        <div className="mt-10 flex gap-6 animate-fade-in-delay-2">
          <div className="glass rounded-xl px-6 py-3 glow">
            <span className="text-white/50 text-sm">300 particles</span>
          </div>
          <div className="glass rounded-xl px-6 py-3">
            <span className="text-white/50 text-sm">Generative connections</span>
          </div>
          <div className="glass rounded-xl px-6 py-3">
            <span className="text-white/50 text-sm">Real-time physics</span>
          </div>
        </div>
        <p className="mt-16 text-sm text-white/15 animate-fade-in-delay-3 animate-pulse-slow">
          crafted with particles & code
        </p>
      </div>

      <StatsOverlay />
    </main>
  );
}
