"use client";

import React from "react";
import HeroArtwork from "./components/HeroArtwork";
import AnimatedHeading from "./components/AnimatedHeading";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#fbfbfd] text-zinc-900">
      {/* 1. Subtle Architectural Dot Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(#d4d4d8 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* 2. Soft Ambient Aura Washes */}
      <div className="absolute top-[-10%] left-[20%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-amber-100/40 via-rose-100/25 to-transparent blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[15%] w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-sky-100/50 via-indigo-100/30 to-transparent blur-[100px] pointer-events-none" />

      {/* 3. Minimal Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-6 py-6 sm:py-8 flex items-center justify-between">
        {/* Brand Monogram */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
              <path
                d="M6 4V20M6 12L18 4M10 10L18 20"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="font-semibold text-sm tracking-[0.25em] text-zinc-900 uppercase font-mono">
            KIEVIA
          </span>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100/80 border border-zinc-200/80 text-[11px] font-mono tracking-wider text-zinc-600">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span>IN DEVELOPMENT</span>
        </div>
      </header>

      {/* 4. Single-Page Hero Centerpiece */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-3xl mx-auto w-full text-center">
        {/* Animated Heading: One-Time Typing on Prefix + Vertical Tumbling Carousel on Suffix */}
        <AnimatedHeading />

        {/* Narrative Subtitle */}
        <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto leading-relaxed mb-8">
          We have secured{" "}
          <strong className="text-zinc-900 font-semibold">kievia.com</strong>{" "}
          and are crafting a modern digital experience engineered for clarity,
          speed, and sensory beauty.
        </p>

        {/* Kinetic Architectural SVG Artwork */}
        <div className="my-2 w-full flex items-center justify-center">
          <HeroArtwork />
        </div>
      </main>

      {/* 5. Minimal Clean Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 py-6 border-t border-zinc-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-zinc-300" />
          <span>Official Launch Portal • kievia.com</span>
        </div>

        <div>
          <span>
            &copy; {new Date().getFullYear()} Kievia. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
