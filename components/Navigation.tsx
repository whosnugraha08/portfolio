"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Nav */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? "bg-ink/80 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-display text-xl md:text-2xl font-bold text-cream tracking-tight"
          >
            A<span className="text-accent">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleClick(item.href)}
                className="font-mono text-[11px] uppercase tracking-[0.15em] text-cream/50 hover:text-cream transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
            <a
              href="mailto:hello@alrefae.com"
              className="font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-cream transition-all duration-300"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-[110]"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[1.5px] bg-cream transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[4.5px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-cream transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[4.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`fixed inset-0 z-[105] bg-ink/95 backdrop-blur-2xl transition-all duration-500 md:hidden flex flex-col items-center justify-center ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {navItems.map((item, i) => (
            <button
              key={item.label}
              onClick={() => handleClick(item.href)}
              className="font-display text-4xl font-bold text-cream hover:text-accent transition-colors duration-300"
              style={{
                transitionDelay: isOpen ? `${i * 80}ms` : "0ms",
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
                transition:
                  "opacity 0.5s ease, transform 0.5s ease, color 0.3s ease",
              }}
            >
              {item.label}
            </button>
          ))}
          <a
            href="mailto:hello@alrefae.com"
            className="mt-4 font-mono text-sm uppercase tracking-[0.15em] text-accent border border-accent px-6 py-3 hover:bg-accent hover:text-cream transition-all duration-300"
            style={{
              transitionDelay: isOpen ? `${navItems.length * 80}ms` : "0ms",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
              transition:
                "opacity 0.5s ease, transform 0.5s ease, background 0.3s ease, color 0.3s ease",
            }}
          >
            Let&apos;s Talk →
          </a>
        </div>
      </div>
    </>
  );
}
