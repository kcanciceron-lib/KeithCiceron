"use client";

import React from "react";

interface MockupProps {
  src: string;
  alt: string;
  onClick?: () => void;
  facing?: "left" | "right";
}

export function ThreeDMacMockup({ src, alt, onClick, facing = "right" }: MockupProps) {
  return (
    <button 
      onClick={onClick}
      className="relative w-full py-8 overflow-visible flex flex-col items-center justify-center select-none text-left cursor-pointer focus:outline-none group border-none bg-transparent"
      aria-label={`View screenshots for ${alt}`}
    >
      {/* Floating iMac Group */}
      <div 
        className="w-full max-w-[420px] aspect-[16/10] relative origin-center"
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* The iMac Monitor & Stand (Floating) */}
        <div 
          className="w-full h-full relative transition-transform duration-500 group-hover:scale-[1.03]"
          style={{
            transformStyle: "preserve-3d",
            animation: `float-imac-${facing} 5s ease-in-out infinite`,
          }}
        >
          {/* iMac Stand Neck */}
          <div 
            className="absolute bottom-[-45px] left-1/2 -translate-x-1/2 w-12 h-16 bg-gradient-to-b from-neutral-300 to-neutral-500 rounded-b-md origin-top shadow-md z-0"
            style={{
              transform: facing === "right" 
                ? "translateZ(-20px) rotateX(20deg) rotateY(5deg)" 
                : "translateZ(-20px) rotateX(20deg) rotateY(-5deg)",
            }}
          />
          {/* iMac Stand Base */}
          <div 
            className="absolute bottom-[-55px] left-1/2 -translate-x-1/2 w-28 h-3 bg-neutral-400 rounded-sm shadow-md z-0"
            style={{
              transform: facing === "right"
                ? "translateZ(-10px) rotateX(10deg) rotateY(3deg)"
                : "translateZ(-10px) rotateX(10deg) rotateY(-3deg)",
            }}
          />
 
          {/* iMac Body (Monitor Bezel) */}
          <div 
            className="absolute inset-0 bg-[#FAFAFA] rounded-[1.5rem] p-2 pb-[2.5rem] shadow-2xl border border-neutral-200 flex flex-col overflow-hidden z-10"
            style={{
              transformStyle: "preserve-3d",
              backfaceVisibility: "visible",
            }}
          >
            {/* Bezel inner border */}
            <div className="flex-1 rounded-[1rem] overflow-hidden border border-neutral-300/40 bg-neutral-900 relative">
              <img 
                src={src} 
                alt={alt} 
                draggable={false}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" 
              />
            </div>
            
            {/* Bottom Bezel Strip (Aluminum) */}
            <div className="absolute bottom-0 inset-x-0 h-[2.5rem] bg-gradient-to-b from-neutral-200 to-neutral-300 border-t border-neutral-300 flex items-center justify-center rounded-b-[1.5rem]">
              {/* Minimal Apple Logo replacement */}
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-800 opacity-60" />
            </div>
          </div>
        </div>
      </div>
 
      {/* Floating Shadow Below iMac */}
      <div 
        className="w-[70%] max-w-[280px] h-3 bg-neutral-900/15 blur-md rounded-full mt-10"
        style={{
          animation: `shadow-imac-${facing} 5s ease-in-out infinite`,
        }}
      />
 
      {/* Local keyframes for animation */}
      <style>{`
        @keyframes float-imac-right {
          0%, 100% {
            transform: translateY(0px) rotateY(14deg) rotateX(8deg) rotateZ(-2deg);
          }
          50% {
            transform: translateY(-12px) rotateY(14deg) rotateX(8deg) rotateZ(-2deg);
          }
        }
        @keyframes float-imac-left {
          0%, 100% {
            transform: translateY(0px) rotateY(-14deg) rotateX(8deg) rotateZ(2deg);
          }
          50% {
            transform: translateY(-12px) rotateY(-14deg) rotateX(8deg) rotateZ(2deg);
          }
        }
        @keyframes shadow-imac-right {
          0%, 100% {
            transform: scale(1) translateX(-15px);
            opacity: 0.15;
          }
          50% {
            transform: scale(0.85) translateX(-15px);
            opacity: 0.08;
          }
        }
        @keyframes shadow-imac-left {
          0%, 100% {
            transform: scale(1) translateX(15px);
            opacity: 0.15;
          }
          50% {
            transform: scale(0.85) translateX(15px);
            opacity: 0.08;
          }
        }
      `}</style>
    </button>
  );
}
