"use client";

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const nameChars = "Alrefae Aditya Nugraha".split("");

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 overflow-hidden"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink to-ink-warm" />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-cream" />
        <div className="absolute top-0 left-2/4 w-[1px] h-full bg-cream" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-cream" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Pre-title label */}
        <div
          className={`transition-all duration-700 delay-300 ${
            isLoaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-accent">
            Visual Designer & DKV Creative
          </span>
        </div>

        {/* Main Name — Character Split Animation */}
        <h1 className="font-display font-bold text-[clamp(40px,10vw,120px)] leading-[0.95] mt-6 mb-6">
          {nameChars.map((char, i) => (
            <span
              key={i}
              className={`inline-block transition-all duration-700 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              } ${char === " " ? "w-[0.25em]" : ""}`}
              style={{
                transitionDelay: `${500 + i * 30}ms`,
                color:
                  i >= "Alrefae ".length && i < "Alrefae Aditya".length
                    ? ""
                    : "",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <p
          className={`font-display italic text-lg md:text-2xl text-ink-muted transition-all duration-700 delay-[1200ms] ${
            isLoaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          Design is not <span className="text-gold">decoration.</span>
          <br />
          It&apos;s <span className="text-cream">communication.</span>
        </p>

        {/* Scroll indicator */}
        <div
          className={`mt-16 md:mt-24 transition-all duration-700 delay-[1600ms] ${
            isLoaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <button
            onClick={() => {
              document
                .querySelector("#work")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex flex-col items-center gap-3 group"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-cream/30 group-hover:text-cream/60 transition-colors">
              Scroll to explore
            </span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-cream/30 to-transparent relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-4 bg-accent animate-[slideDown_2s_ease-in-out_infinite]" />
            </div>
          </button>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 font-mono text-[9px] text-cream/15 tracking-[0.2em] uppercase hidden md:block">
        Portfolio / 2024—2025
      </div>
      <div className="absolute bottom-8 right-8 font-mono text-[9px] text-cream/15 tracking-[0.2em] uppercase hidden md:block">
        Based in Indonesia
      </div>

      <style jsx>{`
        @keyframes slideDown {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(300%); }
        }
      `}</style>
    </section>
  );
}
