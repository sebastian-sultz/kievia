"use client";

import React, { useState, useEffect } from "react";

const PREFIX = "Something thoughtful is ";
const PHRASES = ["taking shape.", "under development."];
const LONGEST_PHRASE = "under development.";

export default function AnimatedHeading() {
  // 1. One-time prefix typewriter state
  const [typedPrefix, setTypedPrefix] = useState("");
  const [isTypingPrefix, setIsTypingPrefix] = useState(true);

  // 2. Rotating suffix state
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [animationState, setAnimationState] = useState<"idle" | "exiting" | "entering">("idle");

  // One-time typing effect on mount
  useEffect(() => {
    let charIndex = 0;
    const interval = setInterval(() => {
      charIndex++;
      setTypedPrefix(PREFIX.slice(0, charIndex));

      if (charIndex >= PREFIX.length) {
        clearInterval(interval);
        setIsTypingPrefix(false);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  // Continuous rotating vertical carousel: runs once on mount without re-trigger cancellation
  useEffect(() => {
    let isMounted = true;

    const interval = setInterval(() => {
      if (!isMounted) return;

      // Step 1: Slide current phrase up and out
      setAnimationState("exiting");

      // Step 2: Swap phrase index and position below offscreen
      setTimeout(() => {
        if (!isMounted) return;
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
        setAnimationState("entering");

        // Step 3: Glide in from bottom to center
        setTimeout(() => {
          if (!isMounted) return;
          setAnimationState("idle");
        }, 50);
      }, 350);
    }, 3200);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // GPU transform classes for smooth 60fps vertical tumbling
  const getRotatorClass = () => {
    if (animationState === "entering") {
      return "translate-y-8 opacity-0";
    }
    if (animationState === "exiting") {
      return "-translate-y-8 opacity-0";
    }
    return "translate-y-0 opacity-100";
  };

  return (
    <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-950 leading-[1.25] mb-5">
      {/* 1. Prefix: One-time typewriter with reserved invisible container */}
      <span className="relative inline-block align-baseline">
        <span className="invisible pointer-events-none select-none whitespace-pre">
          {PREFIX}
        </span>
        <span className="absolute left-0 top-0 whitespace-pre">
          {typedPrefix}
          {isTypingPrefix && (
            <span
              className="inline-block w-[3px] h-[0.82em] ml-0.5 bg-zinc-900 align-middle animate-cursor-blink rounded-sm"
              aria-hidden="true"
            />
          )}
        </span>
      </span>

      {/* 2. Suffix: Vertical rotating carousel with permanent bounding box */}
      <span className="relative inline-flex items-center justify-center align-baseline overflow-hidden px-1">
        {/* Invisible spacer locking width & height to the longest phrase */}
        <span
          className="invisible pointer-events-none select-none whitespace-nowrap"
          aria-hidden="true"
        >
          {LONGEST_PHRASE}
        </span>

        {/* Animated Rotating Phrase */}
        <span
          className={`absolute inset-0 flex items-center justify-center whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-500 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${getRotatorClass()}`}
        >
          {PHRASES[phraseIndex]}
        </span>
      </span>
    </h1>
  );
}
