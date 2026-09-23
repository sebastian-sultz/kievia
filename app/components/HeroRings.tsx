"use client";

import React, { useState } from "react";

export default function HeroRings() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex items-center justify-center w-full max-w-[520px] aspect-square mx-auto select-none group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title="Kievia Core System"
    >
      {/* Outer ambient blur glow behind SVG */}
      <div
        className={`absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-purple-600/25 to-pink-500/20 blur-3xl transition-all duration-700 pointer-events-none ${
          isHovered ? "scale-125 opacity-90" : "scale-100 opacity-60"
        }`}
      />

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 600 600"
        className="w-full h-full relative z-10 transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="cyberCyanViolet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>

          <linearGradient id="goldPurple" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          {/* SVG Glow Filters */}
          <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur1" />
            <feGaussianBlur stdDeviation="15" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Radar Sweep Scan Beam */}
        <g className="animate-radar-sweep opacity-20">
          <path
            d="M 300 300 L 580 300 A 280 280 0 0 0 542 160 Z"
            fill="url(#cyberCyanViolet)"
            opacity="0.4"
          />
        </g>

        {/* 2. Outer Static Grid Guide */}
        <circle
          cx="300"
          cy="300"
          r="285"
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />

        {/* 3. Outer Rotating Dashed Ring (Clockwise) */}
        <g className="animate-spin-slow origin-center">
          <circle
            cx="300"
            cy="300"
            r="260"
            fill="none"
            stroke="url(#cyberCyanViolet)"
            strokeWidth="1.75"
            strokeDasharray="18 40 6 20 80 40"
            opacity="0.75"
          />
          {/* Orbital Nodes along the ring */}
          <circle cx="560" cy="300" r="5" fill="#38bdf8" filter="url(#softGlow)" />
          <circle cx="40" cy="300" r="4" fill="#c084fc" filter="url(#softGlow)" />
          <circle cx="300" cy="560" r="3.5" fill="#06b6d4" />
          <circle cx="300" cy="40" r="3.5" fill="#a855f7" />
        </g>

        {/* 4. Secondary Counter-Rotating Ring with Tick Marks */}
        <g className="animate-spin-reverse-slow origin-center">
          <circle
            cx="300"
            cy="300"
            r="225"
            fill="none"
            stroke="rgba(147, 197, 253, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="8 8"
          />
          {/* Compass / Dial Accent Marks */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <line
              key={i}
              x1="300"
              y1="82"
              x2="300"
              y2="92"
              stroke="#06b6d4"
              strokeWidth="2"
              transform={`rotate(${angle} 300 300)`}
              opacity="0.8"
            />
          ))}
          {/* Satellite orb with halo */}
          <circle cx="460" cy="165" r="4.5" fill="#ec4899" filter="url(#softGlow)" />
        </g>

        {/* 5. Angled Elliptical Gyroscope Ring (Inclined Plane) */}
        <g transform="rotate(-30 300 300)" className="origin-center">
          <ellipse
            cx="300"
            cy="300"
            rx="210"
            ry="75"
            fill="none"
            stroke="url(#goldPurple)"
            strokeWidth="1.5"
            strokeDasharray="12 16 35 16"
            opacity="0.85"
          />
          {/* Orb tracing the ellipse */}
          <circle cx="510" cy="300" r="5" fill="#06b6d4" filter="url(#neonGlow)" />
          <circle cx="90" cy="300" r="4" fill="#a855f7" filter="url(#softGlow)" />
        </g>

        {/* 6. Second Inclined Elliptical Orbit (Counter Tilt) */}
        <g transform="rotate(40 300 300)" className="origin-center">
          <ellipse
            cx="300"
            cy="300"
            rx="185"
            ry="65"
            fill="none"
            stroke="rgba(217, 70, 239, 0.45)"
            strokeWidth="1.2"
            strokeDasharray="6 12 18 12"
          />
          <circle cx="485" cy="300" r="4" fill="#e879f9" filter="url(#softGlow)" />
        </g>

        {/* 7. Inner Fast Rotating Coordinate Ring */}
        <g className="animate-spin-medium origin-center">
          <circle
            cx="300"
            cy="300"
            r="150"
            fill="none"
            stroke="rgba(6, 182, 212, 0.4)"
            strokeWidth="2"
            strokeDasharray="2 14"
          />
          <circle cx="450" cy="300" r="3" fill="#38bdf8" />
          <circle cx="150" cy="300" r="3" fill="#818cf8" />
        </g>

        {/* 8. Inner Pulsing Core Wave Radiators */}
        <g className="animate-pulse-glow origin-center">
          <circle cx="300" cy="300" r="115" fill="none" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="95" fill="none" stroke="rgba(6, 182, 212, 0.35)" strokeWidth="1" />
        </g>

        {/* 9. Central Radiant Glow Background */}
        <circle cx="300" cy="300" r="85" fill="url(#coreGlow)" />

        {/* 10. Centerpiece Emblem: Kievia Futuristic Hexagonal Crystal Monogram */}
        <g className="animate-float-soft origin-center" filter="url(#neonGlow)">
          {/* Outer Prism Hexagon */}
          <polygon
            points="300,230 360,265 360,335 300,370 240,335 240,265"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="url(#cyberCyanViolet)"
            strokeWidth="2.5"
          />

          {/* Internal Facet Geometric Lines */}
          <line x1="300" y1="230" x2="300" y2="370" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
          <line x1="240" y1="265" x2="360" y2="335" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
          <line x1="240" y1="335" x2="360" y2="265" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />

          {/* Stylized Futuristic "K" Icon Inset */}
          <path
            d="M 276 268 L 276 332 M 276 300 L 324 268 M 294 288 L 326 332"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Micro accent corner pips */}
          <circle cx="300" cy="230" r="3" fill="#38bdf8" />
          <circle cx="360" cy="265" r="3" fill="#c084fc" />
          <circle cx="360" cy="335" r="3" fill="#06b6d4" />
          <circle cx="300" cy="370" r="3" fill="#ec4899" />
          <circle cx="240" cy="335" r="3" fill="#8b5cf6" />
          <circle cx="240" cy="265" r="3" fill="#38bdf8" />
        </g>

        {/* 11. Constellation Dust Stars */}
        <g className="animate-star-1">
          <circle cx="220" cy="180" r="1.5" fill="#ffffff" />
          <circle cx="380" cy="420" r="1.8" fill="#38bdf8" />
        </g>
        <g className="animate-star-2">
          <circle cx="420" cy="210" r="1.8" fill="#e879f9" />
          <circle cx="180" cy="390" r="1.5" fill="#a5f3fc" />
        </g>
        <g className="animate-star-3">
          <circle cx="270" cy="460" r="2" fill="#ffffff" />
          <circle cx="330" cy="140" r="2" fill="#c084fc" />
        </g>
      </svg>

      {/* Floating Status Pill Overlay */}
      <div className="absolute -bottom-4 px-4 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/30 backdrop-blur-md text-[11px] font-mono tracking-widest text-cyan-300 uppercase shadow-lg shadow-cyan-950/50 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span>KIEVIA CORE • ONLINE</span>
      </div>
    </div>
  );
}
