"use client";

import { useEffect, useRef, useState } from "react";
import projects from "@/data/projects.json";

const categories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export default function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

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
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <>
      <section
        ref={sectionRef}
        id="work"
        className="relative py-24 md:py-40 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-accent" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              04 — Selected Work
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1.1]">
              Featured{" "}
              <span className="text-ink-muted italic">Projects</span>
            </h2>

            {/* Filter pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`font-mono text-[10px] uppercase tracking-[0.15em] px-4 py-2 border transition-all duration-300 ${
                    activeFilter === cat
                      ? "border-accent bg-accent text-cream"
                      : "border-white/10 text-cream/40 hover:border-white/30 hover:text-cream/70"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 stagger-children">
            {filteredProjects.map((project, i) => (
              <div
                key={project.id}
                data-cursor="view"
                onClick={() => setSelectedProject(project)}
                className={`reveal group relative overflow-hidden bg-ink-warm cursor-pointer ${
                  i === 0
                    ? "md:col-span-2 md:row-span-2 aspect-[16/10]"
                    : "aspect-[4/3]"
                }`}
              >
                {/* Project color background */}
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${project.color} 0%, ${project.color}88 50%, #0A0A0A 100%)`,
                  }}
                />

                {/* Project number */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 font-mono text-[10px] text-cream/20 z-10">
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Category badge */}
                <div className="absolute top-4 right-4 md:top-6 md:right-6 z-10">
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-cream/30 border border-cream/10 px-2 py-1">
                    {project.category}
                  </span>
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-8 z-10">
                  <div className="transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                    <h3
                      className={`font-display font-bold text-cream leading-tight mb-2 ${
                        i === 0
                          ? "text-2xl md:text-4xl"
                          : "text-xl md:text-2xl"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="font-mono text-[10px] text-cream/40 uppercase tracking-[0.1em]">
                      {project.year} — {project.tools.slice(0, 2).join(" · ")}
                    </p>
                  </div>

                  {/* Hover arrow */}
                  <div className="absolute bottom-5 right-5 md:bottom-8 md:right-8 w-10 h-10 border border-cream/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
                    <span className="text-cream text-sm">→</span>
                  </div>
                </div>

                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] bg-ink/95 backdrop-blur-xl overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-28"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="fixed top-6 right-6 md:top-8 md:right-12 w-12 h-12 border border-white/10 flex items-center justify-center text-cream/60 hover:text-cream hover:border-accent transition-all duration-300 z-[210]"
            >
              ✕
            </button>

            {/* Project header */}
            <div className="mb-12">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-4 block">
                {selectedProject.category} — {selectedProject.year}
              </span>
              <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] mb-6">
                {selectedProject.title}
              </h2>
              <p className="text-[15px] text-cream/60 leading-relaxed max-w-2xl">
                {selectedProject.description}
              </p>
            </div>

            {/* Project image */}
            <div
              className="aspect-video mb-8 rounded-sm overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${selectedProject.color} 0%, #0A0A0A 100%)`,
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-mono text-[11px] text-cream/20 uppercase tracking-[0.2em]">
                  Project image
                </span>
              </div>
            </div>

            {/* Tools */}
            <div className="flex flex-wrap gap-2 mb-12">
              {selectedProject.tools.map((tool, i) => (
                <span
                  key={i}
                  className="font-mono text-[10px] uppercase tracking-[0.1em] px-3 py-1.5 border border-white/10 text-cream/50"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* Back button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent border border-accent px-6 py-3 hover:bg-accent hover:text-cream transition-all duration-300"
            >
              ← Back to Work
            </button>
          </div>
        </div>
      )}
    </>
  );
}
