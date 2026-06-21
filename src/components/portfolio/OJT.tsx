"use client";

import { Building2, CalendarDays, CheckCircle2, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { OjtCarousel } from "./OjtCarousel";

const responsibilities = [
  "Managing and testing the online LMS and review portal",
  "Assisting developers in coding, code updates, and bug fixes",
  "Providing Dev support and resolving system integration issues",
  "Documenting system bugs and verifying system performance",
];

const skillsGained = ["LMS Administration", "Dev Support", "Coding Assistance", "Technical QA"];
const technologies = ["LMS Platforms", "Web Dev & Coding", "QA Testing", "Dev Support Tools"];

export function OJT() {
  return (
    <motion.section 
      id="ojt" 
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-20 bg-[#252422] text-[#FFFCF2] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-50 border border-white/[0.04] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.35)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 252, 242, 0.015) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 252, 242, 0.015) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto max-w-6xl relative z-10">
        <SectionHeading
          eyebrow="Internship"
          title={<>OJT <span className="text-[#EB5E28]">Experience</span></>}
          subtitle="My on-the-job training as a Development Assistant Intern."
          theme="dark"
        />

        <Reveal className="mt-14">
          <div className="overflow-hidden rounded-[24px] bg-[#252422] border border-white/[0.05] p-7 sm:p-10 shadow-[0_15px_35px_rgba(0,0,0,0.25)]">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#403D39] text-white">
                  <Building2 className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-display text-lg uppercase tracking-tight text-white">
                    Development Assistant Intern
                  </h3>
                  <p className="text-sm font-semibold text-neutral-400 mt-0.5">
                    LEGASYNCH GROUP OF COMPANIES, INC - NCLEX AMPLIFIED REVIEW CENTER
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#403D39] px-4 py-2 text-xs font-mono tracking-widest text-neutral-300">
                <CalendarDays className="h-3.5 w-3.5" />
                INTERNSHIP
              </span>
            </div>

            {/* Split layout: Text details on Left, 3D slider on Right */}
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] items-center">
              
              {/* Left Column: Internship details */}
              <div className="flex flex-col justify-center">
                <p className="text-sm leading-relaxed text-neutral-300 mb-8 max-w-2xl">
                  Participated in manual testing, bug reporting, and quality assurance processes for web and mobile applications, helping identify usability and functional defects.
                </p>

                <div className="grid gap-6 sm:grid-cols-3">
                  <div>
                    <h4 className="font-display mb-3 text-[11px] uppercase tracking-wider text-neutral-300">
                      Responsibilities
                    </h4>
                    <ul className="space-y-3">
                      {responsibilities.map((r) => (
                        <li key={r} className="flex gap-2 text-xs sm:text-sm text-neutral-300">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#EB5E28]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-display mb-3 text-[11px] uppercase tracking-wider text-neutral-300">
                      Skills Gained
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillsGained.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-white/10 bg-[#403D39] px-3.5 py-1.5 text-xs font-medium text-neutral-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display mb-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-neutral-300">
                      <Cpu className="h-4 w-4 text-neutral-400" /> Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-[#403D39] px-3.5 py-1.5 text-xs font-medium text-neutral-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: 3D Coverflow Slider */}
              <div className="flex items-center justify-center w-full overflow-visible py-4 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-8">
                <OjtCarousel />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </motion.section>
  );
}
