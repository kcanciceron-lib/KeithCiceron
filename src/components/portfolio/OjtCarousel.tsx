"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { OJT_PHOTOS } from "@/lib/portfolio-data";

export function OjtCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const isPointerDown = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);

  // Auto-play interval: every 4 seconds, unless hovered
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === OJT_PHOTOS.length - 1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? OJT_PHOTOS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === OJT_PHOTOS.length - 1 ? 0 : prev + 1));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isPointerDown.current = true;
    startX.current = e.clientX;
    startY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent, clickedIndex: number) => {
    if (!isPointerDown.current) return;
    isPointerDown.current = false;

    const deltaX = e.clientX - startX.current;
    const deltaY = e.clientY - startY.current;

    // Check if click or drag
    if (Math.abs(deltaX) < 8 && Math.abs(deltaY) < 8) {
      setActiveIndex(clickedIndex);
    } else {
      if (deltaX > 45) {
        handlePrev();
      } else if (deltaX < -45) {
        handleNext();
      }
    }
  };

  const getCardStyle = (index: number) => {
    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);

    let translateX = 0;
    if (offset < 0) {
      translateX = offset * 120 - 30; 
    } else if (offset > 0) {
      translateX = offset * 120 + 30;
    }

    const rotateY = offset < 0 ? 32 : offset > 0 ? -32 : 0;
    const translateZ = absOffset * -100;
    const scale = absOffset === 0 ? 1 : 0.8;
    const zIndex = 20 - absOffset;
    const opacity = absOffset > 1 ? 0.3 : 1; 

    return {
      position: "absolute" as const,
      width: "280px",
      height: "190px",
      left: "calc(50% - 140px)",
      top: "calc(50% - 95px)",
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      zIndex,
      opacity,
      transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s, z-index 0.6s",
      transformStyle: "preserve-3d" as const,
      backfaceVisibility: "hidden" as const,
      WebkitBoxReflect: "below 8px linear-gradient(transparent, transparent 65%, rgba(0,0,0,0.15))",
    };
  };

  return (
    <div 
      className="relative flex flex-col items-center justify-center w-full select-none"
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setIsHovered(false);
        isPointerDown.current = false;
      }}
    >
      {/* 3D Coverflow Slide Container */}
      <div 
        className="relative w-full h-[300px] flex items-center justify-center scale-[0.6] xs:scale-75 sm:scale-[0.85] md:scale-[0.9] lg:scale-100 origin-center overflow-visible"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
      >
        {OJT_PHOTOS.map((photo, index) => (
          <div
            key={index}
            style={getCardStyle(index)}
            onPointerDown={handlePointerDown}
            onPointerUp={(e) => handlePointerUp(e, index)}
            className="rounded-[1.25rem] overflow-hidden border border-white/20 bg-neutral-800 shadow-2xl cursor-pointer"
          >
            <img
              src={photo.src}
              alt={photo.caption}
              draggable={false}
              className="h-full w-full object-cover filter grayscale contrast-[1.1] hover:grayscale-0 transition-all duration-500"
            />
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-[-1.5rem] lg:left-[-3rem] z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#403D39]/80 border border-white/10 text-white backdrop-blur-md hover:bg-[#EB5E28] hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-[-1.5rem] lg:right-[-3rem] z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#403D39]/80 border border-white/10 text-white backdrop-blur-md hover:bg-[#EB5E28] hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex gap-2.5 mt-[-1rem] mb-4">
        {OJT_PHOTOS.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === activeIndex ? "w-6 bg-[#EB5E28]" : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Active Slide Caption Display */}
      <div className="text-center max-w-sm px-4 min-h-[40px]">
        <p className="text-[10px] font-mono tracking-widest text-[#CCC5B9]/60 uppercase mb-1">
          OJT Snapshot {activeIndex + 1} of {OJT_PHOTOS.length}
        </p>
        <p className="text-xs sm:text-sm italic font-medium text-[#FFFCF2] leading-relaxed">
          "{OJT_PHOTOS[activeIndex].caption}"
        </p>
      </div>
    </div>
  );
}
