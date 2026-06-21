"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <motion.section 
      id="education" 
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-20 bg-[#FFFCF2] text-[#252422] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-60 border border-neutral-200/30 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.15)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(37, 36, 34, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(37, 36, 34, 0.035) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto max-w-3xl relative z-10">
        <SectionHeading 
          eyebrow="Education" 
          title={<>Academic <span className="text-[#EB5E28]">background</span></>} 
          theme="light" 
        />

        <div className="relative mt-14 pl-8">
          {/* Timeline Line */}
          <div className="absolute left-2.5 top-2 h-full w-px bg-neutral-200" />
          
          <div className="space-y-8">
            {EDUCATION.map((edu, i) => (
              <Reveal key={edu.school} delay={i * 0.1}>
                <div className="relative">
                  {/* Timeline Badge */}
                  <span className="absolute -left-[1.55rem] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-white ring-4 ring-[#FFFCF2]">
                    <GraduationCap className="h-3 w-3" />
                  </span>

                  <motion.div 
                    whileHover={{ x: 6 }} 
                    className="rounded-3xl bg-white border border-neutral-200/60 p-6 shadow-lg hover:border-neutral-300 transition duration-300"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-widest font-mono text-neutral-500">
                        {edu.period}
                      </span>
                      {/* Monochrome badge */}
                      <span className="rounded-full bg-neutral-100 border border-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-600">
                        {edu.badge}
                      </span>
                    </div>
                    
                    <h3 className="font-display mt-3 text-base uppercase tracking-tight text-neutral-900">
                      {edu.school}
                    </h3>
                    
                    {edu.detail && (
                      <p className="text-sm font-medium text-neutral-600 mt-1">
                        {edu.detail}
                      </p>
                    )}
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
