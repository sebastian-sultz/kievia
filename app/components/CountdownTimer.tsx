"use client";

import React, { useEffect, useState } from "react";
import { useMounted } from "../hooks/useMounted";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const mounted = useMounted();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 27,
    hours: 14,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    // Fixed reference target launch date: 28 days from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 28);
    targetDate.setHours(12, 0, 0, 0);

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: "DAYS", value: mounted ? timeLeft.days : 27, max: 60 },
    { label: "HOURS", value: mounted ? timeLeft.hours : 14, max: 24 },
    { label: "MINUTES", value: mounted ? timeLeft.minutes : 42, max: 60 },
    { label: "SECONDS", value: mounted ? timeLeft.seconds : 18, max: 60 },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto my-8">
      {/* Header Label */}
      <div className="flex items-center justify-between px-2 mb-3 text-xs uppercase tracking-widest text-slate-400 font-mono">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          ESTIMATED LAUNCH WINDOW
        </span>
        <span className="text-purple-400 font-semibold">T-MINUS COUNTDOWN</span>
      </div>

      {/* Grid of Time Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {timeUnits.map((unit, index) => (
          <div
            key={index}
            className="group relative flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl glass-panel hover:glass-panel-glow transition-all duration-300 transform hover:-translate-y-1"
          >
            {/* Ambient subtle corner glow on card */}
            <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-tr-2xl pointer-events-none" />

            {/* Digit Display */}
            <div className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              {String(unit.value).padStart(2, "0")}
            </div>

            {/* Progress bar line */}
            <div className="w-full h-1 bg-slate-800/80 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 transition-all duration-1000"
                style={{
                  width: `${Math.min(100, Math.max(5, (unit.value / unit.max) * 100))}%`,
                }}
              />
            </div>

            {/* Label */}
            <span className="mt-2 text-[10px] sm:text-[11px] font-mono tracking-widest text-slate-400 uppercase group-hover:text-slate-200">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
