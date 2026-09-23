"use client";

import React from "react";

export default function HeroArtwork() {
  return (
    <div className="relative flex items-center justify-center w-full max-w-[400px] aspect-square mx-auto select-none">
      {/* Soft Luminous Backdrop Aura - Static to avoid GPU fill rate lag */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-amber-200/40 via-violet-200/35 to-sky-200/40 blur-3xl opacity-75 pointer-events-none" />

      {/* Kinetic Architectural SVG */}
      <svg
        viewBox="0 0 500 500"
        className="w-full h-full relative z-10 animate-float-gentle"
      >
        <defs>
          <linearGradient id="lightGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="50%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <radialGradient id="centerAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#f8fafc" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Outer Delicate Guide Track */}
        <circle
          cx="250"
          cy="250"
          r="230"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="1"
          strokeDasharray="4 8"
        />

        {/* 2. Outer Rotating Ring (Clockwise) with Kinetic Dots */}
        <g className="animate-spin-slow">
          <circle
            cx="250"
            cy="250"
            r="215"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="1.25"
            strokeDasharray="16 32 4 16 64 32"
          />
          {/* Orbital Satellites */}
          <circle cx="465" cy="250" r="4" fill="#4f46e5" />
          <circle cx="35" cy="250" r="3" fill="#d97706" />
          <circle cx="250" cy="465" r="3.5" fill="#0284c7" />
          <circle cx="250" cy="35" r="3" fill="#09090b" />
        </g>

        {/* 3. Concentric Dial with Architectural Tick Marks (Counter Clockwise) */}
        <g className="animate-spin-reverse-slow">
          <circle
            cx="250"
            cy="250"
            r="185"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="2 12"
            opacity="0.65"
          />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
            <line
              key={i}
              x1="250"
              y1="70"
              x2="250"
              y2="78"
              stroke="#64748b"
              strokeWidth={i % 3 === 0 ? "1.5" : "0.75"}
              transform={`rotate(${deg} 250 250)`}
            />
          ))}
          <circle cx="380" cy="140" r="3.5" fill="#0284c7" />
        </g>

        {/* 4. Elliptical Gyroscope Ring 1 (Inclined Plane) */}
        <g transform="rotate(-35 250 250)">
          <ellipse
            cx="250"
            cy="250"
            rx="175"
            ry="65"
            fill="none"
            stroke="url(#lightGradient1)"
            strokeWidth="1.5"
            strokeDasharray="8 12 36 12"
          />
          <circle cx="425" cy="250" r="4" fill="#4f46e5" />
        </g>

        {/* 5. Elliptical Gyroscope Ring 2 (Opposite Angle) */}
        <g transform="rotate(45 250 250)">
          <ellipse
            cx="250"
            cy="250"
            rx="155"
            ry="55"
            fill="none"
            stroke="#64748b"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.7"
          />
          <circle cx="405" cy="250" r="3.5" fill="#d97706" />
        </g>

        {/* 6. Inner Geometric Orbit (Medium Speed) */}
        <g className="animate-spin-medium">
          <circle
            cx="250"
            cy="250"
            r="120"
            fill="none"
            stroke="#09090b"
            strokeWidth="1.2"
            strokeDasharray="20 40 5 15"
          />
          <circle cx="370" cy="250" r="3" fill="#09090b" />
          <circle cx="130" cy="250" r="2.5" fill="#64748b" />
        </g>

        {/* 7. Central Radiant Core Backdrop */}
        <circle cx="250" cy="250" r="75" fill="url(#centerAura)" />

        {/* 8. Breathing Inner Ripple Rings */}
        <g className="animate-pulse-subtle">
          <circle
            cx="250"
            cy="250"
            r="90"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <circle
            cx="250"
            cy="250"
            r="70"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        </g>

        {/* 9. Centerpiece: Kievia Sculptural Geometric Monogram */}
        <g>
          {/* Ambient subtle back drop */}
          <polygon
            points="250,197 295,223 295,281 250,307 205,281 205,223"
            fill="rgba(15, 23, 42, 0.04)"
          />

          {/* Crisp Hexagonal Facet Emblem */}
          <polygon
            points="250,195 295,221 295,279 250,305 205,279 205,221"
            fill="#ffffff"
            stroke="#09090b"
            strokeWidth="1.75"
          />

          {/* Clean Interior Geometry Lines */}
          <line x1="250" y1="195" x2="250" y2="305" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="205" y1="221" x2="295" y2="279" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="205" y1="279" x2="295" y2="221" stroke="#f1f5f9" strokeWidth="1" />

          {/* Minimal Elegant "K" Monogram */}
          <path
            d="M 233 226 L 233 274 M 233 250 L 267 226 M 245 242 L 269 274"
            fill="none"
            stroke="#09090b"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Corner Pips */}
          <circle cx="250" cy="195" r="2.5" fill="#4f46e5" />
          <circle cx="295" cy="221" r="2.5" fill="#0284c7" />
          <circle cx="295" cy="279" r="2.5" fill="#d97706" />
          <circle cx="250" cy="305" r="2.5" fill="#4f46e5" />
          <circle cx="205" cy="279" r="2.5" fill="#0284c7" />
          <circle cx="205" cy="221" r="2.5" fill="#d97706" />
        </g>
      </svg>
    </div>
  );
}
