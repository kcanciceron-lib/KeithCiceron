"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink, Github, Images } from "lucide-react";
import { useState } from "react";
import { PROJECTS } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Lightbox, type LightboxImage } from "./Lightbox";
import { ThreeDMacMockup } from "./ThreeDMacMockup";

export function Projects() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(null);

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative px-4 py-24 sm:py-32 bg-[#FFFCF2] text-[#252422] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-40 border border-neutral-200/30 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.15)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(37, 36, 34, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(37, 36, 34, 0.035) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto max-w-6xl relative z-10">
        <SectionHeading
          eyebrow="Projects"
          title={<>Project <span className="text-[#EB5E28]">Showcase</span></>}
          subtitle="Selected work — expand any card to browse screenshots and UI screens."
          theme="light"
        />        <div className="mt-16 space-y-16 sm:space-y-24">
          {PROJECTS.map((project, i) => {
            const isOpen = expanded === i;
            const isEven = i % 2 === 0;
            return (
              <Reveal key={project.title} delay={i * 0.1}>
                <div className="grid gap-8 items-center md:grid-cols-2">
                  {/* Image Column */}
                  <div className={isEven ? "md:order-1" : "md:order-2"}>
                    <ThreeDMacMockup
                      src={project.image}
                      alt={project.title}
                      facing={isEven ? "right" : "left"}
                      onClick={() => setLightbox({ images: project.shots.map((s) => ({ src: s, caption: project.title })), index: 0 })}
                    />
                  </div>

                  {/* Details Column */}
                  <div className={`flex flex-col p-2 ${isEven ? "md:order-2" : "md:order-1"}`}>
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-tight text-neutral-950 leading-none mb-1.5">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-[10px] font-bold text-neutral-600 uppercase tracking-wider"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Demo and Github Buttons */}
                    <div className="mt-6 flex items-center gap-3 max-w-sm">
                      {project.demo && project.demo !== "#" ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#EB5E28] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-[#d04e1c] cursor-pointer shadow-md hover:scale-102 duration-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                        </a>
                      ) : (
                        <div
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-neutral-200 border border-neutral-300 px-5 py-3.5 text-xs font-bold text-neutral-400 cursor-default select-none"
                        >
                          Private
                        </div>
                      )}
                      {project.github && project.github !== "#" ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-3.5 text-xs font-bold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950 cursor-pointer"
                        >
                          <Github className="h-3.5 w-3.5" /> GitHub
                        </a>
                      ) : (
                        <div
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-100/50 px-5 py-3.5 text-xs font-bold text-neutral-400 cursor-default select-none"
                        >
                          <Github className="h-3.5 w-3.5" /> Private
                        </div>
                      )}
                    </div>

                    {/* View Screenshots toggle */}
                    <button
                      onClick={() => setExpanded(isOpen ? null : i)}
                      className="mt-5 flex items-center gap-1.5 text-xs font-bold text-neutral-500 transition hover:text-neutral-950 cursor-pointer self-start"
                      aria-expanded={isOpen}
                    >
                      {isOpen ? "Hide screenshots" : "View screenshots"}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 grid grid-cols-3 gap-2">
                            {project.shots.map((shot, si) => (
                              <button
                                key={shot + si}
                                onClick={() =>
                                  setLightbox({
                                    images: project.shots.map((s) => ({
                                      src: s,
                                      caption: project.title,
                                    })),
                                    index: si,
                                  })
                                }
                                className="overflow-hidden rounded-xl border border-neutral-200 cursor-pointer shadow-sm hover:border-neutral-400/60 bg-neutral-100"
                                aria-label={`Open screenshot ${si + 1}`}
                              >
                                <img
                                  src={shot}
                                  alt={`${project.title} screenshot ${si + 1}`}
                                  loading="lazy"
                                  className="aspect-video h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                                />
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Lightbox
        images={lightbox?.images ?? []}
        index={lightbox ? lightbox.index : null}
        onClose={() => setLightbox(null)}
        onIndexChange={(idx) => setLightbox((prev) => (prev ? { ...prev, index: idx } : prev))}
      />
    </motion.section>
  );
}
