"use client";

import React, { useState } from "react";
import { Cpu, Zap, Compass, X, Sparkles, ChevronRight } from "lucide-react";

interface Pillar {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  icon: React.ReactNode;
  gradient: string;
  glowColor: string;
}

export default function TeaserCards() {
  const [activeModal, setActiveModal] = useState<Pillar | null>(null);

  const pillars: Pillar[] = [
    {
      id: "intelligence",
      tag: "PILLAR 01",
      title: "Contextual Intelligence",
      subtitle: "Autonomous Agentic Flow",
      description:
        "Kievia embeds dynamic cognition directly into user actions, eliminating friction and transforming complex execution pipelines into fluid intuitive moments.",
      specs: ["Sub-second inference", "Local context memory", "Multi-modal orchestration"],
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      gradient: "from-cyan-500/20 via-sky-500/10 to-transparent",
      glowColor: "group-hover:border-cyan-500/40",
    },
    {
      id: "sensory",
      tag: "PILLAR 02",
      title: "Sensory Interface",
      subtitle: "Tactile Digital Craft",
      description:
        "Engineered with obsessive devotion to micro-delight, dynamic physics, and responsive light refractions that make interacting with software feel organic and exhilarating.",
      specs: ["120 FPS fluid physics", "Haptic visual feedback", "Adaptive dark spectrums"],
      icon: <Compass className="w-6 h-6 text-purple-400" />,
      gradient: "from-purple-500/20 via-fuchsia-500/10 to-transparent",
      glowColor: "group-hover:border-purple-500/40",
    },
    {
      id: "edge",
      tag: "PILLAR 03",
      title: "Zero-Latency Core",
      subtitle: "Distributed Global Edge",
      description:
        "Built on a decentralized edge mesh fabric delivering sub-millisecond roundtrips globally, with instant sync and bulletproof end-to-end security.",
      specs: ["99.999% uptime guarantee", "Encrypted sovereign state", "Sub-10ms global TTFB"],
      icon: <Zap className="w-6 h-6 text-pink-400" />,
      gradient: "from-pink-500/20 via-rose-500/10 to-transparent",
      glowColor: "group-hover:border-pink-500/40",
    },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto my-16 px-4">
      <div className="text-center mb-10">
        <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase bg-cyan-950/40 border border-cyan-800/40 px-3.5 py-1 rounded-full">
          SNEAK PEEK
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-3">
          What We Are Engineering
        </h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mt-2">
          Kievia is built from the ground up to redefine your expectations of digital capability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            onClick={() => setActiveModal(pillar)}
            className={`group relative rounded-2xl glass-panel p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 border border-white/10 ${pillar.glowColor}`}
          >
            {/* Ambient inner glow */}
            <div
              className={`absolute inset-0 bg-gradient-to-b ${pillar.gradient} opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500 pointer-events-none`}
            />

            {/* Top Bar with Icon & Tag */}
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <span className="text-[10px] font-mono tracking-wider text-slate-400 group-hover:text-cyan-300">
                {pillar.tag}
              </span>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h4 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                {pillar.title}
              </h4>
              <p className="text-xs font-medium text-slate-400 mb-3">{pillar.subtitle}</p>
              <p className="text-xs text-slate-400/90 leading-relaxed line-clamp-3">
                {pillar.description}
              </p>
            </div>

            {/* Footer action */}
            <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-cyan-400/80 group-hover:text-cyan-300 relative z-10">
              <span>Inspect protocol</span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Drawer for In-Depth Sneak Peek */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg glass-panel-glow rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 flex items-center justify-center">
                {activeModal.icon}
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-cyan-400">
                  {activeModal.tag}
                </span>
                <h3 className="text-xl font-bold text-white">{activeModal.title}</h3>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {activeModal.description}
            </p>

            {/* Spec Highlights */}
            <div className="space-y-2 mb-6">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
                Key Architecture Specifications:
              </span>
              <div className="grid grid-cols-1 gap-2 pt-1">
                {activeModal.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-200 font-mono"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-3 rounded-xl glass-button text-white font-medium text-sm transition-all"
            >
              Acknowledge & Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
