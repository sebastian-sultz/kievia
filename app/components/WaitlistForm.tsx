"use client";

import React, { useState, useSyncExternalStore } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, Sparkles, Copy, Check, ArrowRight, ShieldCheck, Mail } from "lucide-react";

interface WaitlistEntry {
  email: string;
  rank: number;
  ticketId: string;
  date: string;
}

const STORAGE_KEY = "kievia_vip_entry";

function getStorageSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot(): null {
  return null;
}

const storageListeners = new Set<() => void>();
function subscribe(callback: () => void) {
  storageListeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    storageListeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function notifyStorageChange() {
  storageListeners.forEach((listener) => listener());
}

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const rawSavedEntry = useSyncExternalStore(subscribe, getStorageSnapshot, getServerSnapshot);
  const userEntry: WaitlistEntry | null = rawSavedEntry ? JSON.parse(rawSavedEntry) : null;
  const isRegistered = Boolean(userEntry);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.65 },
        colors: ["#06b6d4", "#8b5cf6", "#ec4899", "#38bdf8"],
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#8b5cf6", "#06b6d4"],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#ec4899", "#38bdf8"],
        });
      }, 250);
    } catch {
      // fallback
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !email.includes("@") || !email.includes(".")) {
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const randomRank = Math.floor(Math.random() * 45) + 38;
      const randomId = "KV-" + Math.floor(1000 + Math.random() * 9000);
      const newEntry: WaitlistEntry = {
        email,
        rank: randomRank,
        ticketId: randomId,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newEntry));
        notifyStorageChange();
      } catch {
        // ignore
      }

      setIsSubmitting(false);
      triggerCelebration();
    }, 800);
  };

  const handleCopyLink = () => {
    const inviteUrl = typeof window !== "undefined" ? window.location.href : "https://kievia.com";
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      notifyStorageChange();
    } catch {
      // ignore
    }
    setEmail("");
  };

  return (
    <div className="w-full max-w-xl mx-auto my-6">
      {!isRegistered ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Email Input Wrapper */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-75 group-focus-within:opacity-100 transition duration-500" />

            <div className="relative flex flex-col sm:flex-row items-center gap-2 p-1.5 sm:p-2 rounded-2xl bg-slate-950/90 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center pl-3.5 text-slate-400">
                <Mail className="w-5 h-5 text-cyan-400/80" />
              </div>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for private early access..."
                disabled={isSubmitting}
                className="w-full bg-transparent px-3 py-3 text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3 rounded-xl glass-button text-white font-medium text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer hover:shadow-cyan-500/25 transition-all"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Reserving...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
                    <span>Get Early Access</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p className="text-rose-400 text-xs text-center font-mono mt-1">{errorMessage}</p>
          )}

          {/* Social Proof info */}
          <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-mono mt-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Strictly Zero Spam
            </span>
            <span>•</span>
            <span className="text-cyan-300/80">3,420+ already on waitlist</span>
          </div>
        </form>
      ) : (
        /* VIP Ticket Badge */
        <div className="relative rounded-2xl overflow-hidden glass-panel-glow p-6 sm:p-7 text-left transform transition-all animate-float-soft">
          {/* Decorative Corner Hologram Lines */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/20 via-purple-500/20 to-transparent pointer-events-none" />

          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-900/40">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest text-cyan-400 uppercase">
                  VIP ACCESS RESERVED
                </span>
                <h4 className="text-lg font-bold text-white tracking-tight">Kievia Founder Cohort</h4>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                QUEUE PRIORITY
              </span>
              <span className="text-2xl font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">
                #{userEntry?.rank || "042"}
              </span>
            </div>
          </div>

          {/* Ticket Metadata Bar */}
          <div className="my-5 p-3.5 rounded-xl bg-slate-900/80 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-slate-400 block text-[10px]">TICKET ID</span>
              <span className="text-slate-200 font-semibold">{userEntry?.ticketId || "KV-8821"}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">REGISTERED TO</span>
              <span className="text-slate-200 truncate max-w-[180px] block">
                {userEntry?.email}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">TIER</span>
              <span className="text-emerald-400 font-semibold">Priority Beta</span>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <p className="text-xs text-slate-300">
              Share your invite link to move up into the first 10 spots:
            </p>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-400/30 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied link!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Share Invite</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="text-[11px] text-slate-400 hover:text-slate-200 underline px-2 py-1 transition-colors cursor-pointer"
              >
                Change
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
