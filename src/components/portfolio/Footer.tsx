"use client";

import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socials = [
    { label: "GITHUB", url: "https://github.com/keithciceron" },
    { label: "FACEBOOK", url: "https://www.facebook.com/keith.ciceron" },
    { label: "TIKTOK", url: "https://www.tiktok.com/@keith_ciceron" },
    { label: "LINKEDIN", url: "https://www.linkedin.com/in/keith-ciceron" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative bg-[#252422] px-6 py-20 md:py-24 text-white overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-[2.5rem] md:rounded-b-[3.5rem] mx-4 md:mx-6 mb-4 md:mb-6 -mt-10 md:-mt-14 z-50 border border-white/[0.04] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.35)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 252, 242, 0.015) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 252, 242, 0.015) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      {/* Visual noise texture for premium agency feel */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-12 relative z-10">
        
        {/* Name with Overlapping Signature */}
        <div className="relative w-full flex items-center justify-center py-6 select-none">
          <h2 className="font-display text-2xl sm:text-4xl md:text-6xl lg:text-[7.5rem] xl:text-[8.5rem] font-black leading-none tracking-tighter uppercase text-[#EB5E28] text-center whitespace-nowrap">
            KEITH CICERON
          </h2>
          
          <div className="absolute left-1/2 top-[50%] w-64 sm:w-[24rem] md:w-[30rem] lg:w-[38rem] xl:w-[44rem] h-auto pointer-events-none -translate-x-1/2 -translate-y-1/2 z-20">
            <img
              src="/images/signature.png"
              alt="Keith Ciceron signature"
              loading="lazy"
              className="w-full h-auto opacity-100 [filter:invert(1)_brightness(2)]"
            />
          </div>
        </div>

        {/* Contact Info (Moved from Contact Section) */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6 md:gap-12 text-xs md:text-sm font-mono tracking-widest text-[#CCC5B9] mt-2 mb-4 w-full">
          <a 
            href="mailto:ciceronkeith4@gmail.com" 
            className="flex items-center gap-2 hover:text-[#EB5E28] transition-colors duration-300 group"
          >
            <Mail className="h-4 w-4 text-[#EB5E28] group-hover:scale-110 transition-transform" /> 
            <span>ciceronkeith4@gmail.com</span>
          </a>
          <a 
            href="tel:+639944933136" 
            className="flex items-center gap-2 hover:text-[#EB5E28] transition-colors duration-300 group"
          >
            <Phone className="h-4 w-4 text-[#EB5E28] group-hover:scale-110 transition-transform" /> 
            <span>+63 9944933136</span>
          </a>
          <div className="flex items-center gap-2 select-text">
            <MapPin className="h-4 w-4 text-[#EB5E28]" /> 
            <span>San Miguel, Manila</span>
          </div>
        </div>

        {/* Bottom Navigation and Copyright */}
        <div className="w-full flex flex-col items-center justify-between gap-8 pt-8 sm:flex-row border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 md:gap-16">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs md:text-sm font-mono tracking-widest text-white/80 hover:text-white transition duration-300 font-bold"
              >
                {s.label}
              </a>
            ))}
          </div>

          <p className="text-[10px] font-mono tracking-widest text-white/40">
            © {new Date().getFullYear()} KEITH CICERON • ALL RIGHTS RESERVED
          </p>
        </div>

      </div>

      {/* Back to top button positioned at absolute bottom-right corner */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-6 right-6 md:bottom-8 md:right-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#EB5E28] text-white hover:bg-[#d04e1c] hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer shrink-0 z-30"
        aria-label="Back to top"
      >
        <ArrowUp className="h-6 w-6 stroke-[3.5]" />
      </button>
    </motion.footer>
  );
}
