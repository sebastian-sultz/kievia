"use client";

import React, { useEffect, useState } from "react";
import { useMounted } from "../hooks/useMounted";

export default function InteractiveBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const mounted = useMounted();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Deep Space Base */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Static Atmospheric Glow Orbs */}
      <div className="absolute -top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[130px]" />
      <div className="absolute top-[35%] -right-[15%] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[150px]" />
      <div className="absolute -bottom-[20%] left-[25%] w-[700px] h-[700px] rounded-full bg-indigo-600/10 blur-[140px]" />

      {/* Interactive Cursor Spotlight */}
      {mounted && (
        <div
          className="absolute w-[600px] h-[600px] rounded-full pointer-events-none transition-transform duration-300 ease-out -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, rgba(6, 182, 212, 0.04) 40%, transparent 70%)",
          }}
        />
      )}
    </div>
  );
}
