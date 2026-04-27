"use client";

import { useEffect, useRef, useState } from "react";
import profile from "@/data/profile.json";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            start = Math.floor(eased * target);
            setCount(start);
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("revealed");
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-40 px-6 md:px-12 bg-ink-warm"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-[1px] bg-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            03 — About
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Text */}
          <div>
            <h2 className="reveal font-display text-3xl md:text-5xl font-bold leading-[1.1] mb-8">
              Not just a designer.
              <br />
              <span className="text-ink-muted italic">A visual thinker.</span>
            </h2>

            <p className="reveal text-[15px] text-cream/60 leading-relaxed mb-6">
              {profile.manifesto}
            </p>

            <p className="reveal text-[15px] text-cream/60 leading-relaxed mb-10">
              {profile.manifestoExtended}
            </p>

            {/* Stats */}
            <div className="reveal grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              {profile.stats.map((stat, i) => (
                <div key={i}>
                  <div className="font-display text-3xl md:text-4xl font-bold text-cream">
                    <CountUp
                      target={stat.value}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-cream/40 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photo placeholder */}
          <div className="reveal relative">
            <div className="relative aspect-[3/4] bg-ink rounded-sm overflow-hidden group">
              {/* Placeholder photo area */}
              <div className="absolute inset-0 bg-gradient-to-br from-ink-warm via-ink to-accent/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-display text-6xl md:text-8xl font-bold text-cream/5">
                    A
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/20 mt-2">
                    Your photo here
                  </div>
                </div>
              </div>

              {/* Decorative border */}
              <div className="absolute inset-4 border border-cream/5 pointer-events-none" />
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-4 -left-4 bg-accent px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-cream">
              Since 2022
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
