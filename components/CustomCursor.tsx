"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    // Hide on mobile/touch devices
    if (window.matchMedia("(max-width: 768px)").matches) return;
    if ("ontouchstart" in window) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px) scale(${isHovering ? 1.5 : 1})`;
      requestAnimationFrame(animate);
    };

    const onMouseEnter = () => setIsHidden(false);
    const onMouseLeave = () => setIsHidden(true);

    const handleHoverables = () => {
      const interactives = document.querySelectorAll(
        'a, button, [data-cursor="pointer"], input, textarea, select'
      );
      const projectCards = document.querySelectorAll('[data-cursor="view"]');

      interactives.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovering(true));
        el.addEventListener("mouseleave", () => {
          setIsHovering(false);
          setCursorText("");
        });
      });

      projectCards.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          setIsHovering(true);
          setCursorText("View");
        });
        el.addEventListener("mouseleave", () => {
          setIsHovering(false);
          setCursorText("");
        });
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);
    animate();

    // Run initially and observe for DOM changes
    handleHoverables();
    const observer = new MutationObserver(handleHoverables);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      observer.disconnect();
    };
  }, [isHovering]);

  return (
    <>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 bg-cream rounded-full pointer-events-none z-[10000] transition-opacity duration-300 mix-blend-difference hidden md:block ${
          isHidden ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-10 h-10 border border-cream/40 rounded-full pointer-events-none z-[10000] transition-all duration-300 mix-blend-difference hidden md:block ${
          isHidden ? "opacity-0" : "opacity-100"
        } ${isHovering ? "border-accent bg-accent/10" : ""}`}
      >
        {cursorText && (
          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-mono uppercase tracking-widest text-cream">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
}
