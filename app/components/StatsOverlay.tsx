"use client";

import { useEffect, useState } from "react";

export default function StatsOverlay() {
  const [fps, setFps] = useState(0);
  const [particleCount] = useState(300);

  useEffect(() => {
    let frames = 0;
    let lastTime = performance.now();

    const measure = () => {
      frames++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(frames);
        frames = 0;
        lastTime = now;
      }
      requestAnimationFrame(measure);
    };

    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="fixed top-6 right-6 z-20 glass rounded-xl px-4 py-3 text-xs font-mono text-white/30 space-y-1">
      <div>{fps} FPS</div>
      <div>{particleCount} particles</div>
    </div>
  );
}
