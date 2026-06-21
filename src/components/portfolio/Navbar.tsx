"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/lib/portfolio-data";
import { scrollToSection, useScrollSpy } from "./useScrollSpy";
import { cn } from "@/lib/utils";

// Map each section ID to its light/dark theme layout color
const SECTION_THEMES: Record<string, "light" | "dark"> = {
  home: "light",
  about: "light",
  skills: "dark",
  experience: "dark",
  ojt: "dark",
  education: "dark",
  trainings: "dark",
  projects: "light",
  contact: "dark",
};

export function Navbar() {
  const active = useScrollSpy();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sectionTheme, setSectionTheme] = useState<"light" | "dark">("light");

  // Track overall scroll threshold
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section theme in real-time to adapt navbar style
  useEffect(() => {
    const ids = Object.keys(SECTION_THEMES);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        
        if (visible[0]) {
          const currentId = visible[0].target.id;
          const theme = SECTION_THEMES[currentId] || "light";
          setSectionTheme(theme);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.1, 0.3, 0.5, 0.8, 1.0] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  const isLight = sectionTheme === "light";

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ease-in-out sm:px-6",
          scrolled 
            ? isLight 
              ? "bg-[#FFFCF2]/85 border border-[#CCC5B9]/40 text-[#252422] shadow-sm backdrop-blur-md"
              : "bg-[#252422]/85 border border-white/[0.08] text-[#FFFCF2] shadow-md backdrop-blur-md"
            : "border border-transparent bg-transparent"
        )}
      >
        {/* Brand / Logo (LEFT) */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={cn(
            "flex items-center gap-1.5 font-display text-sm sm:text-lg font-extrabold tracking-tight cursor-pointer transition-colors duration-500",
            isLight ? "text-[#252422]" : "text-[#FFFCF2]"
          )}
          aria-label="Go to home"
        >
          <img 
            src="/logo-kc.png?v=1" 
            width={24} 
            height={24} 
            className={cn(
              "h-6 w-6 rounded-full border object-cover transition-all duration-500 sm:h-7 sm:w-7",
              isLight ? "invert-0 border-[#CCC5B9]/50" : "invert border-white/20"
            )} 
            alt="KC Logo" 
          />
          <span className="hidden sm:inline">KEITH</span>
        </button>

        {/* Center menu (CENTER) */}
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                className={cn(
                  "relative rounded-full px-2 py-1 text-[8px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-wider transition-colors duration-500 cursor-pointer sm:px-4 sm:py-2",
                  active === item.id
                    ? "text-[#EB5E28]"
                    : isLight ? "text-neutral-500 hover:text-neutral-950" : "text-neutral-400 hover:text-white"
                )}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className={cn(
                      "absolute inset-0 -z-10 rounded-full transition-colors duration-500",
                      isLight ? "bg-[#EB5E28]/10" : "bg-[#EB5E28]/20"
                    )}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Action Button (RIGHT) */}
        <div>
          <button
            onClick={() => go("contact")}
            className={cn(
              "rounded-full px-2.5 py-1.5 text-[8px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-widest transition-all duration-500 cursor-pointer shadow-sm sm:px-5 sm:py-2.5",
              isLight 
                ? "bg-neutral-950 text-white hover:bg-neutral-800" 
                : "bg-white text-black hover:bg-neutral-200"
            )}
          >
            Hire Me
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
