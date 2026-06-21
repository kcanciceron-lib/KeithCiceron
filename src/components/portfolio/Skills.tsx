"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { IconCloud } from "./IconCloud";

export function Skills() {
  const renderCategory = (cat: typeof SKILLS[number]) => (
    <div 
      key={cat.name} 
      className="text-left w-full"
    >
      <div className="flex items-center gap-2.5 mb-3">
        <span 
          className="w-3 h-3 rounded-full" 
          style={{ backgroundColor: cat.dotColor }}
        />
        <h4 className="font-display text-xs sm:text-sm uppercase tracking-widest text-neutral-800 font-bold">
          {cat.name}
        </h4>
      </div>
      <div className="grid grid-cols-2 gap-2 w-full max-w-[320px] lg:max-w-[360px]">
        {cat.skills.map((s) => {
          const Icon = s.icon;
          // Fix white/almost-white icons on light backgrounds
          const iconColor = s.color === "#FAFAFA" || s.color === "#ffffff" ? "#252422" : s.color;
          return (
            <span 
              key={s.name} 
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-100/50 border border-neutral-200/30 px-3 py-2 text-[13px] sm:text-sm font-semibold text-neutral-700 transition hover:bg-neutral-200/50 hover:text-neutral-900 duration-200 w-full"
            >
              {Icon && <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" style={{ color: iconColor }} />}
              <span>{s.name}</span>
            </span>
          );
        })}
      </div>
    </div>
  );

  return (
    <motion.section 
      id="skills" 
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-24 sm:py-32 md:py-40 bg-[#FFFCF2] text-[#252422] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-20 border border-neutral-200/30 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.15)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(37, 36, 34, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(37, 36, 34, 0.035) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      {/* Subtle background ambient spot behind the globe */}
      <div className="absolute right-0 bottom-0 pointer-events-none flex items-center justify-center z-0 opacity-40">
        <div className="w-[50vw] h-[50vw] rounded-full bg-purple-500/[0.015] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        <SectionHeading
          eyebrow="Tech Stack"
          title={<>Tools I <span className="text-[#EB5E28]">build with</span></>}
          subtitle="A growing toolkit across the front end, back end, databases, and design."
          theme="light"
        />

        {/* 3-column desktop layout with forced row alignment */}
        <div className="mt-16 grid gap-x-16 gap-y-10 grid-cols-1 lg:grid-cols-[1.2fr_1.3fr_1.2fr] lg:grid-rows-3 items-center justify-center max-w-6xl mx-auto relative z-10">
          
          {/* Globe (Centered on desktop, top on mobile) */}
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-3 flex items-center justify-center relative overflow-visible w-full h-full lg:px-4 py-6 lg:py-0 order-1 lg:order-none">
            {/* Ambient globe glow */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
              <div className="w-[400px] h-[400px] sm:w-[580px] sm:h-[580px] rounded-full bg-purple-500/[0.015] blur-[80px]" />
            </div>
            
            <div className="relative z-10 scale-95 sm:scale-100 max-w-[360px] sm:max-w-[560px]">
              <IconCloud />
            </div>
          </div>

          {/* Frontend (Row 1 Left) */}
          <div className="lg:col-start-1 lg:row-start-1 order-2 lg:order-none">
            <Reveal delay={0.05}>
              {renderCategory(SKILLS[0])}
            </Reveal>
          </div>

          {/* Design (Row 1 Right) */}
          <div className="lg:col-start-3 lg:row-start-1 order-5 lg:order-none">
            <Reveal delay={0.1}>
              {renderCategory(SKILLS[3])}
            </Reveal>
          </div>

          {/* Backend (Row 2 Left) */}
          <div className="lg:col-start-1 lg:row-start-2 order-3 lg:order-none">
            <Reveal delay={0.15}>
              {renderCategory(SKILLS[1])}
            </Reveal>
          </div>

          {/* Tools & DevOps (Row 2 Right) */}
          <div className="lg:col-start-3 lg:row-start-2 order-6 lg:order-none">
            <Reveal delay={0.2}>
              {renderCategory(SKILLS[4])}
            </Reveal>
          </div>

          {/* Database (Row 3 Left) */}
          <div className="lg:col-start-1 lg:row-start-3 order-4 lg:order-none">
            <Reveal delay={0.25}>
              {renderCategory(SKILLS[2])}
            </Reveal>
          </div>

          {/* Additional Skills (Row 3 Right) */}
          <div className="lg:col-start-3 lg:row-start-3 order-7 lg:order-none">
            <Reveal delay={0.3}>
              {renderCategory(SKILLS[5])}
            </Reveal>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
