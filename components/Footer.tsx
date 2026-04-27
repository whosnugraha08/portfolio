"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-[10px] text-cream/20 uppercase tracking-[0.15em]">
          © {new Date().getFullYear()} Alrefae Aditya Nugraha
        </div>
        <div className="font-mono text-[10px] text-cream/20 uppercase tracking-[0.15em]">
          Designed & Built with ♥
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-mono text-[10px] text-cream/20 uppercase tracking-[0.15em] hover:text-accent transition-colors duration-300"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
