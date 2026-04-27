"use client";

import { useEffect, useRef } from "react";
import profile from "@/data/profile.json";

const socialIcons: Record<string, string> = {
  instagram: "IG",
  behance: "Be",
  linkedin: "Li",
  dribbble: "Dr",
};

export default function Contact() {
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
      id="contact"
      className="relative py-24 md:py-40 px-6 md:px-12 bg-ink-warm"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Section label */}
        <div className="reveal flex items-center justify-center gap-3 mb-6">
          <div className="w-8 h-[1px] bg-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            07 — Contact
          </span>
          <div className="w-8 h-[1px] bg-accent" />
        </div>

        {/* Big heading */}
        <h2 className="reveal font-display text-4xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6">
          Let&apos;s make
          <br />
          something{" "}
          <span className="italic text-gold">great.</span>
        </h2>

        <p className="reveal text-[15px] text-cream/40 mb-12 max-w-lg mx-auto">
          Have a project in mind, or just want to say hello? I&apos;m always
          open to new opportunities and creative collaborations.
        </p>

        {/* Big email */}
        <div className="reveal mb-16">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block font-display text-xl md:text-3xl text-cream border-b-2 border-cream/10 hover:border-accent pb-2 transition-colors duration-300 group"
          >
            {profile.email}
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </a>
        </div>

        {/* Social links */}
        <div className="reveal flex items-center justify-center gap-4">
          {Object.entries(profile.social).map(([platform, url]) => (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-white/10 flex items-center justify-center font-mono text-[11px] text-cream/40 hover:text-cream hover:border-accent hover:bg-accent/10 transition-all duration-300"
            >
              {socialIcons[platform] || platform[0].toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
