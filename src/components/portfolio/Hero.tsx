"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { scrollToSection } from "./useScrollSpy";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center justify-center bg-[#FFFCF2] text-[#252422] px-4 py-20 overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mt-28 mx-4 md:mx-6 relative z-0 border border-neutral-200/30 shadow-md"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(37, 36, 34, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(37, 36, 34, 0.035) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      {/* Background visual texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
      
      {/* Subtle background ambient spot */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
        <div className="w-[60vw] h-[60vw] rounded-full bg-[#252422]/[0.015] blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-xs font-bold tracking-[0.3em] text-[#EB5E28] uppercase mb-6 sm:mb-8"
        >
          AVAILABLE FOR WORK
        </motion.span>

        {/* Massive Headline & Signature Overlay */}
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.15, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-7xl md:text-[6.5rem] lg:text-[8rem] xl:text-[9.5rem] font-black leading-[0.85] tracking-tighter uppercase text-neutral-950 max-w-4xl"
          >
            <span className="text-[#EB5E28]">Keith Ciceron.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            animate={{ opacity: 0.85, scale: 1, rotate: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-[50%] w-80 sm:w-[28rem] md:w-[40rem] lg:w-[48rem] xl:w-[56rem] h-auto pointer-events-none -translate-x-1/2 -translate-y-1/2 select-none z-20"
          >
            <img
              src="/images/signature.png"
              alt="Keith Ciceron signature"
              className="w-full h-auto [filter:brightness(0)]"
            />
          </motion.div>
        </div>

        {/* Roles Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 font-sans text-base sm:text-lg md:text-xl lg:text-2xl font-medium tracking-wide text-neutral-800 max-w-3xl leading-relaxed"
        >
          I build modern, user-friendly, and scalable web applications with a focus on clean code and thoughtful design.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12"
        >
          <MagneticButton onClick={() => scrollToSection("projects")}>
            <span className="px-3">View Projects</span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Bounce scroll down button */}
      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neutral-400 transition-colors duration-300 hover:text-neutral-900 cursor-pointer z-10"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </button>
    </section>
  );
}
