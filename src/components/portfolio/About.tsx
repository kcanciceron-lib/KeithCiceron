"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { ThreeDGallery } from "./ThreeDGallery";

export function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-28 sm:py-36 md:py-44 bg-[#252422] text-[#FFFCF2] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-10 border border-white/[0.04] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.35)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 252, 242, 0.015) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 252, 242, 0.015) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      {/* Huge Background Typography - Infinite Scrolling Ticker Left-to-Right */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 overflow-hidden opacity-[0.01] flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            ease: "linear",
            duration: 40,
            repeat: Infinity,
          }}
          className="flex whitespace-nowrap"
        >
          <span className="font-display text-[18vw] leading-none uppercase tracking-tighter text-white pr-20">
            KEITH CZIMONNE ANDERSON CICERON
          </span>
          <span className="font-display text-[18vw] leading-none uppercase tracking-tighter text-white pr-20">
            KEITH CZIMONNE ANDERSON CICERON
          </span>
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24 items-center">

          {/* Left Column: 3D Rotating Image Gallery */}
          <Reveal className="relative flex justify-center items-center overflow-visible">
            <ThreeDGallery />
          </Reveal>

          {/* Right Column: Bio Content */}
          <Reveal delay={0.15}>
            <div className="flex flex-col">
              {/* Eyebrow */}
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#EB5E28] mb-5">
                ABOUT ME
              </span>

              {/* Title */}
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tighter text-white leading-[0.9] mb-8">
                High-fidelity development for <br /><span className="text-[#EB5E28]">modern web experiences.</span>
              </h2>

              {/* Bio description */}
              <div className="space-y-6 text-sm sm:text-base leading-relaxed text-neutral-300">
                <p>
                  I'm currently pursuing a Bachelor of Science in Information Technology at San Sebastian College – Recoletos Manila. Driven by a passion for software development and web technologies, I love designing and building digital systems that solve real-world problems.
                </p>
                <p>
                  My developer philosophy is rooted in simplicity, clean code structure, and meticulous attention to user interfaces. I bridge the gap between creative UI/UX designs and high-performance server logic.
                </p>
              </div>

              {/* Editorial Highlights Row/Grid */}
              <div className="mt-10 pt-10 border-t border-white/10 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-xs uppercase tracking-wider text-neutral-200 mb-2">
                    Education & honors
                  </h4>
                  <p className="text-xs text-neutral-400 font-medium leading-relaxed">
                    BS Information Technology <br />
                    San Sebastian College – Recoletos Manila <br />
                    Consistent Academic Dean's Lister
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-xs uppercase tracking-wider text-neutral-200 mb-2">
                    Core Specializations
                  </h4>
                  <p className="text-xs text-neutral-400 font-medium leading-relaxed">
                    Software Dev & Web Dev <br />
                    System Design & Desktop Logic <br />
                    UI/UX Prototyping in Figma
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </motion.section>
  );
}
