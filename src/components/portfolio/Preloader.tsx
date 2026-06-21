"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);
  const [isDestroyed, setIsDestroyed] = useState(false);
  
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"INITIALIZING" | "WELCOME">("INITIALIZING");

  // Force mount on client to avoid hydration mismatch on dynamic counters
  useEffect(() => {
    setMounted(true);
  }, []);

  // Smooth progress counter
  useEffect(() => {
    if (!mounted || isDestroyed) return;

    let current = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 2) + 1;
      current += increment;

      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setProgress(100);
        setStatus("WELCOME");

        // Delay exit slightly so the user sees the "WELCOME" state
        const exitTimer = setTimeout(() => {
          setShow(false);
        }, 800);

        // Completely unmount the preloader after exit slide animation completes (0.85s)
        const destroyTimer = setTimeout(() => {
          setIsDestroyed(true);
        }, 1800);

        return () => {
          clearTimeout(exitTimer);
          clearTimeout(destroyTimer);
        };
      } else {
        setProgress(current);
      }
    }, 30); // smooth, responsive loading time

    return () => clearInterval(interval);
  }, [mounted, isDestroyed]);

  if (!mounted || isDestroyed) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#252422] p-6 sm:p-10 select-none overflow-hidden"
        >
          {/* Inject infinite scrolling text marquee animation styles */}
          <style>{`
            @keyframes marquee {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
            .animate-marquee {
              animation: marquee 24s linear infinite;
            }
          `}</style>

          {/* Subtle noise/grain texture overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
            }}
          />

          {/* Ambient Spotlight Glow behind the text */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
            <div className="w-[50vw] h-[50vw] rounded-full bg-white/[0.015] blur-[120px]" />
          </div>

          {/* Top Header Bar */}
          <div className="w-full flex items-center justify-between relative z-30">
            <span className="font-sans text-xs font-bold tracking-widest text-[#FFFCF2]/90 uppercase">
              Keith Ciceron
            </span>
            
            {/* Pulsing loading bars in brand orange */}
            <div className="flex items-end gap-1 h-5">
              <span className="w-1 bg-[#EB5E28] rounded-full animate-bounce h-3.5" style={{ animationDuration: "0.8s", animationDelay: "0s" }} />
              <span className="w-1 bg-[#EB5E28] rounded-full animate-bounce h-5" style={{ animationDuration: "0.8s", animationDelay: "0.15s" }} />
              <span className="w-1 bg-[#EB5E28] rounded-full animate-bounce h-2.5" style={{ animationDuration: "0.8s", animationDelay: "0.3s" }} />
            </div>
          </div>

          {/* Center Content: Scrolling Text Marquee & Centered Pill */}
          <div className="relative flex h-full w-full items-center justify-center">
            
            {/* Infinite Horizontal Scrolling Roles Text */}
            <div className="absolute inset-x-0 flex items-center justify-start overflow-hidden pointer-events-none select-none z-0">
              <div className="flex whitespace-nowrap text-[12vw] font-display font-extrabold text-[#FFFCF2]/[0.035] uppercase tracking-tighter animate-marquee leading-none select-none">
                <span>SOFTWARE DEVELOPER • WEB DEVELOPER • IT GRADUATE • &nbsp;</span>
                <span>SOFTWARE DEVELOPER • WEB DEVELOPER • IT GRADUATE • &nbsp;</span>
              </div>
            </div>

            {/* Central Floating Pill - Themed to Keith's Brand Color Style */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={!show ? { scale: 0.9, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 bg-[#403D39] text-[#FFFCF2] px-8 py-5 rounded-full flex items-center justify-between gap-10 shadow-2xl border border-white/[0.05] min-w-[290px] sm:min-w-[340px]"
            >
              <span className="text-sm font-semibold tracking-widest font-mono text-[#CCC5B9]">
                {status === "INITIALIZING" ? "INITIALIZING" : "WELCOME"}
              </span>
              <div className="flex items-center text-sm font-semibold tracking-wider font-mono text-[#FFFCF2] min-w-[55px] justify-end">
                <span className={status === "WELCOME" ? "text-[#EB5E28]" : "text-[#FFFCF2]"}>
                  {status === "INITIALIZING" ? `${progress}%` : "•"}
                </span>
                {/* Blinking block terminal cursor in brand orange */}
                <span className="inline-block w-2.5 h-3.5 bg-[#EB5E28] ml-2 animate-pulse" />
              </div>
            </motion.div>
          </div>

          {/* Bottom Footer Bar */}
          <div className="w-full flex items-center justify-between relative z-30 font-mono text-[9px] tracking-[0.2em] text-[#FFFCF2]/30 uppercase">
            <span>© 2026</span>
            <span>SYSTEM INIT</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
