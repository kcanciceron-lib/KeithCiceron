"use client";

import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "dark",
}: SectionHeadingProps) {
  const isLight = theme === "light";

  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span 
        className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#EB5E28]"
      >
        {eyebrow}
      </span>
      <h2 
        className={`font-display font-bold mt-4 text-4xl uppercase tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl leading-none transition-colors duration-300 ${
          isLight ? "text-[#252422]" : "text-[#FFFCF2]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p 
          className={`mt-5 text-sm sm:text-base leading-relaxed max-w-xl mx-auto transition-colors duration-300 ${
            isLight ? "text-neutral-600" : "text-[#CCC5B9]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
