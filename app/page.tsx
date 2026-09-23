"use client";

import React, { useState } from "react";
import HeroRings from "./components/HeroRings";
import CountdownTimer from "./components/CountdownTimer";
import WaitlistForm from "./components/WaitlistForm";
import TeaserCards from "./components/TeaserCards";
import AmbientAudio from "./components/AmbientAudio";
import InteractiveBackground from "./components/InteractiveBackground";
import { Share2, Check, Globe, Disc, Radio, ExternalLink } from "lucide-react";

export default function Home() {
  const [shareToast, setShareToast] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-purple-500/40">
      {/* Dynamic Background Effects */}
      <InteractiveBackground />

      {/* Top Header Bar */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 p-[1px] shadow-lg shadow-purple-900/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none">
                <path
                  d="M6 4V20M6 12L18 4M10 10L18 20"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-[0.2em] text-white font-mono flex items-center gap-1.5">
              KIEVIA
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping inline-block" />
            </span>
            <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase -mt-0.5">
              DOMAIN ACQUIRED • COMING SOON
            </span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <AmbientAudio />

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-all cursor-pointer backdrop-blur-md"
            title="Share page"
          >
            {shareToast ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-cyan-300" />
                <span className="hidden sm:inline">Share</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-6 pb-16 max-w-5xl mx-auto w-full text-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-purple-500/30 text-xs font-mono tracking-wider text-purple-300 mb-6 backdrop-blur-md shadow-lg shadow-purple-950/40">
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>PROJECT REVEAL INCOMING</span>
          <span className="w-1 h-1 rounded-full bg-purple-400" />
          <span className="text-slate-400">VERSION 1.0</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.08] mb-6">
          Something Extraordinary is{" "}
          <span className="shimmer-text">Brewing at Kievia.</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
          You have arrived at the future home of <strong className="text-white font-semibold">Kievia</strong>.
          We are quietly engineering a transcendent digital experience uniting intelligence,
          sensory aesthetics, and high-frequency execution.
        </p>

        {/* Animated Gyroscope SVG Centerpiece */}
        <div className="my-2 sm:my-6 w-full flex items-center justify-center">
          <HeroRings />
        </div>

        {/* Countdown Timer */}
        <CountdownTimer />

        {/* VIP Early Access Waitlist Form */}
        <WaitlistForm />

        {/* Sneak Peek Pillars */}
        <TeaserCards />
      </main>

      {/* Footer & Transmission Metrics */}
      <footer className="relative z-20 border-t border-white/5 bg-slate-950/80 backdrop-blur-xl py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          {/* Left domain verification */}
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400" />
            <span>
              Official Domain Verified:{" "}
              <strong className="text-slate-200">kievia.com</strong>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
            >
              <span>X (Twitter)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-300 transition-colors flex items-center gap-1"
            >
              <span>Discord</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-slate-100 transition-colors flex items-center gap-1"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Right copyright */}
          <div className="flex items-center gap-2">
            <Disc className="w-3.5 h-3.5 text-purple-400 animate-spin-slow" />
            <span>&copy; {new Date().getFullYear()} Kievia. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
