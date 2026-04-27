"use client";

import { useEffect, useRef } from "react";
import skills from "@/data/skills.json";

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("revealed"), i * 100);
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
      id="skills"
      className="relative py-24 md:py-40 px-6 md:px-12 bg-ink-warm"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-[1px] bg-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            05 — Services
          </span>
        </div>

        <h2 className="reveal font-display text-3xl md:text-5xl font-bold leading-[1.1] mb-16">
          What I{" "}
          <span className="text-ink-muted italic">Do Best</span>
        </h2>

        {/* Skills list - accordion/expandable style */}
        <div className="space-y-0">
          {skills.map((skill, i) => (
            <div
              key={skill.id}
              className="reveal group border-t border-white/5 last:border-b"
            >
              <div className="flex items-start md:items-center justify-between gap-6 py-6 md:py-8">
                <div className="flex items-start gap-4 md:gap-8 flex-1">
                  {/* Number */}
                  <span className="font-mono text-[11px] text-accent/60 pt-1.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <span className="text-2xl md:text-3xl text-cream/20 group-hover:text-gold transition-colors duration-500 shrink-0">
                    {skill.icon}
                  </span>

                  <div className="flex-1">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-cream group-hover:text-gold transition-colors duration-300">
                      {skill.title}
                    </h3>
                    <p className="text-[13px] text-cream/40 leading-relaxed mt-2 max-w-lg md:opacity-0 md:group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0 transition-all duration-500">
                      {skill.description}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="w-8 h-8 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold/30 group-hover:bg-gold/5 transition-all duration-300">
                  <span className="text-cream/20 group-hover:text-gold text-xs transition-colors duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
