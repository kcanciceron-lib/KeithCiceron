"use client";

import { motion } from "framer-motion";
import { Briefcase, ChevronLeft, ChevronRight, Eye, Image as ImageIcon } from "lucide-react";
import { EXPERIENCE } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

import { useState, useEffect, useRef } from "react";

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play interval: every 5 seconds, unless paused or flipped
  useEffect(() => {
    if (isPaused || isFlipped) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === EXPERIENCE.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, isFlipped]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    setActiveIndex((prev) => (prev === 0 ? EXPERIENCE.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    setActiveIndex((prev) => (prev === EXPERIENCE.length - 1 ? 0 : prev + 1));
  };

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
    setIsPaused(true); // Stop auto-sliding once clicked
  };

  const exp = EXPERIENCE[activeIndex];

  return (
    <motion.section 
      id="experience" 
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-24 sm:py-32 bg-[#403D39] text-[#FFFCF2] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-30 border border-white/[0.04] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.35)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 252, 242, 0.015) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 252, 242, 0.015) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto max-w-4xl w-full relative z-10">
        <SectionHeading
          eyebrow="Experience"
          title={<>Where I've <span className="text-[#EB5E28]">worked</span></>}
          subtitle="Hands-on roles in quality assurance, testing, and creative production."
          theme="dark"
        />

        <div className="mt-14 flex flex-col items-center">
          {/* Card Container with Perspective */}
          <div 
            className="relative w-full max-w-2xl h-[420px] sm:h-[380px]"
            style={{ perspective: "1500px" }}
          >
            {/* Inner Flipping Element */}
            <motion.div
              onClick={handleCardClick}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full h-full cursor-pointer rounded-[2rem] shadow-2xl border border-white/[0.05]"
            >
              {/* FRONT SIDE (IMAGE VIEW) */}
              <div 
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 w-full h-full rounded-[2rem] overflow-hidden bg-[#252422] flex flex-col justify-end"
              >
                {/* Visual Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={exp.image}
                    alt={exp.role}
                    className="w-full h-full object-cover filter grayscale contrast-125 brightness-[0.75] hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                  />
                  {/* Subtle dark overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                </div>

                {/* Front Text Overlay */}
                <div className="relative z-10 p-8 sm:p-10 text-left">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EB5E28]">
                    {exp.period}
                  </span>
                  <h3 className="font-display text-2xl uppercase tracking-tight text-white mt-1.5 leading-tight sm:text-3xl">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-300 mt-0.5">
                    {exp.company}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-neutral-400 group">
                    <Eye className="h-4 w-4 text-[#EB5E28] animate-pulse" />
                    <span className="uppercase tracking-widest group-hover:text-white transition duration-300">
                      Click to reveal details
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK SIDE (TEXT DETAILS VIEW) */}
              <div 
                style={{ 
                  backfaceVisibility: "hidden", 
                  transform: "rotateY(180deg)" 
                }}
                className="absolute inset-0 w-full h-full rounded-[2rem] bg-[#252422] p-8 sm:p-10 flex flex-col justify-between overflow-y-auto"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl uppercase tracking-tight text-[#FFFCF2] leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-semibold text-neutral-400 mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EB5E28] bg-white/[0.03] border border-white/10 px-3 py-1.5 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {exp.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm text-neutral-300 leading-relaxed text-left">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#EB5E28]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#EB5E28]">
                  <ImageIcon className="h-4 w-4" />
                  <span className="uppercase tracking-widest">
                    Click to view photo
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Left navigation arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-[-1.25rem] sm:left-[-3rem] top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#252422]/80 border border-white/10 text-white backdrop-blur-md hover:bg-[#EB5E28] hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
              aria-label="Previous experience"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Right navigation arrow */}
            <button
              onClick={handleNext}
              className="absolute right-[-1.25rem] sm:right-[-3rem] top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#252422]/80 border border-white/10 text-white backdrop-blur-md hover:bg-[#EB5E28] hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
              aria-label="Next experience"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div className="flex gap-2.5 mt-8">
            {EXPERIENCE.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                  setActiveIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === activeIndex ? "w-6 bg-[#EB5E28]" : "w-2 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to experience ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
