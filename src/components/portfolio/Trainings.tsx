"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react";
import { TRAININGS } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Stagger, staggerItem } from "./Reveal";

import { useState, useEffect } from "react";

export function Trainings() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play interval: every 4 seconds, unless paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === TRAININGS.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev === 0 ? TRAININGS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev === TRAININGS.length - 1 ? 0 : prev + 1));
  };

  const handleCardClick = (idx: number) => {
    setActiveIndex(idx);
    setIsPaused(true);
  };

  return (
    <motion.section 
      id="trainings" 
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-20 bg-[#403D39] text-[#FFFCF2] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-70 border border-white/[0.04] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.35)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 252, 242, 0.015) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 252, 242, 0.015) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto max-w-5xl w-full relative z-10">
        <SectionHeading
          eyebrow="Activities"
          title={<>Trainings & <span className="text-[#EB5E28]">Activities</span></>}
          subtitle="Workshops, hackathons, and seminars that shaped my growth."
          theme="dark"
        />

        <div className="relative mt-14 flex flex-col items-center">
          {/* Centering view window for the carousel */}
          <div className="relative w-full overflow-hidden py-6 px-4">
            <div 
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] gap-6"
              style={{
                transform: `translateX(calc(50% - 150px - ${activeIndex * 324}px))` 
              }}
            >
              {TRAININGS.map((t, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div 
                    key={t.title}
                    onClick={() => handleCardClick(idx)}
                    className={`w-[300px] shrink-0 transition-all duration-500 rounded-3xl p-7 border cursor-pointer select-none ${
                      isActive 
                        ? "bg-[#252422] border-[#EB5E28] shadow-[0_20px_40px_-10px_rgba(235,94,40,0.25)] scale-[1.03] opacity-100"
                        : "bg-[#252422]/60 border-white/[0.03] scale-95 opacity-35 hover:opacity-65"
                    }`}
                  >
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 mb-5 ${
                      isActive ? "bg-[#EB5E28] text-white" : "bg-white/10 text-white/70"
                    }`}>
                      <Trophy className="h-6 w-6" />
                    </div>
                    
                    <h3 className="font-display text-sm uppercase tracking-tight text-white leading-snug min-h-[40px] flex items-center">
                      {t.title}
                    </h3>
                    
                    <p className="mt-4 text-xs font-semibold text-neutral-400 border-t border-white/5 pt-4">
                      <span className={isActive ? "text-[#EB5E28] font-bold" : "text-neutral-300"}>{t.role}</span> · <span className="font-mono">{t.date}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-4 mt-6 items-center">
            {/* Left arrow */}
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252422] border border-white/10 text-white hover:bg-[#EB5E28] hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 shadow-md cursor-pointer"
              aria-label="Previous training"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Pagination markers */}
            <div className="flex gap-2">
              {TRAININGS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleCardClick(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex ? "w-6 bg-[#EB5E28]" : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Right arrow */}
            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252422] border border-white/10 text-white hover:bg-[#EB5E28] hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 shadow-md cursor-pointer"
              aria-label="Next training"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
