"use client";

const items = [
  "Branding",
  "Illustration",
  "Typography",
  "Visual Design",
  "DKV",
  "Visual Storytelling",
  "Packaging",
  "Editorial",
  "UI/UX",
  "Creative Direction",
];

export default function Marquee() {
  const marqueeContent = items.map((item, i) => (
    <span key={i} className="flex items-center gap-6 md:gap-8 shrink-0">
      <span className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-cream/10 hover:text-cream/30 transition-colors duration-500 whitespace-nowrap">
        {item}
      </span>
      <span className="text-accent/30 text-lg">✦</span>
    </span>
  ));

  return (
    <div className="relative py-8 md:py-12 overflow-hidden bg-ink border-y border-white/5 group">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ink to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ink to-transparent z-10" />

      {/* Marquee track */}
      <div className="flex gap-6 md:gap-8 animate-marquee group-hover:[animation-duration:60s] transition-all">
        {marqueeContent}
        {marqueeContent}
      </div>
    </div>
  );
}
