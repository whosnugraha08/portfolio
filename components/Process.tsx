"use client";

import { useEffect, useRef } from "react";

const processSteps = [
  {
    num: "01",
    title: "Research & Discovery",
    description:
      "Deep diving into the brand, audience, and competitive landscape. Understanding the problem before designing the solution.",
    tag: "Strategy",
  },
  {
    num: "02",
    title: "Concept & Sketching",
    description:
      "Exploring ideas through rapid sketches and mood boards. Letting creativity flow before refining direction.",
    tag: "Ideation",
  },
  {
    num: "03",
    title: "Digital Execution",
    description:
      "Translating concepts into polished digital outputs. Precision in every pixel, intention in every choice.",
    tag: "Production",
  },
  {
    num: "04",
    title: "Refinement & Delivery",
    description:
      "Iterating based on feedback, perfecting details, and delivering production-ready assets with comprehensive guidelines.",
    tag: "Completion",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("revealed"), i * 150);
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
      id="process"
      className="relative py-24 md:py-40 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="w-8 h-[1px] bg-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            06 — Process
          </span>
        </div>

        <h2 className="reveal font-display text-3xl md:text-5xl font-bold leading-[1.1] mb-16">
          Behind{" "}
          <span className="text-ink-muted italic">The Work</span>
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 md:-translate-x-[0.5px]" />

          <div className="space-y-12 md:space-y-24">
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                className={`reveal relative flex flex-col md:flex-row gap-6 md:gap-16 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot on timeline */}
                <div className="absolute left-[15px] md:left-1/2 top-2 w-[9px] h-[9px] bg-accent rounded-full md:-translate-x-1/2 z-10 ring-4 ring-ink" />

                {/* Content */}
                <div
                  className={`flex-1 pl-12 md:pl-0 ${
                    i % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:pl-16 md:text-left"
                  }`}
                >
                  <span className="font-mono text-[10px] text-accent/60 uppercase tracking-[0.2em]">
                    {step.tag}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold mt-2 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[13px] text-cream/50 leading-relaxed max-w-sm inline-block">
                    {step.description}
                  </p>
                </div>

                {/* Number on opposite side */}
                <div
                  className={`hidden md:flex flex-1 items-start ${
                    i % 2 === 0
                      ? "pl-16 justify-start"
                      : "pr-16 justify-end"
                  }`}
                >
                  <span className="font-display text-7xl font-bold text-cream/[0.03]">
                    {step.num}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
