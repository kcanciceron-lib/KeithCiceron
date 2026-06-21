"use client";

import React, { useState, useEffect, useRef } from "react";
import { Move } from "lucide-react";

export function ThreeDGallery() {
  const images = [
    "/images/profile/keith-white-shirt.jpg",
    "/images/profile/keith-brown-shirt.jpg",
    "/images/profile/keith3.jpeg",
    "/images/profile/keith4.jpeg",
    "/images/profile/keith5.jpeg",
  ];

  const [rotation, setRotation] = useState(0);
  const isPointerDown = useRef(false);
  const startX = useRef(0);
  const startRotation = useRef(0);
  const velocity = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto rotation and inertia physics decay loop
  useEffect(() => {
    let animationFrameId: number;

    const updatePhysics = () => {
      if (!isPointerDown.current) {
        if (Math.abs(velocity.current) > 0.005) {
          // Momentum glide on release
          setRotation((r) => r + velocity.current * 16);
          velocity.current *= 0.95; // Friction decay
        } else if (!isHovered) {
          // Slow constant auto-rotation when idle
          setRotation((r) => r + 0.12);
        }
      }
      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    animationFrameId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  const handlePointerDown = (e: React.PointerEvent) => {
    isPointerDown.current = true;
    startX.current = e.clientX;
    startRotation.current = rotation;
    lastX.current = e.clientX;
    lastTime.current = performance.now();
    velocity.current = 0;

    const handlePointerMoveGlobal = (moveEvent: PointerEvent) => {
      const deltaX = moveEvent.clientX - startX.current;
      // Rotation angle change relative to horizontal drag movement
      const currentRotation = startRotation.current + deltaX * 0.35;
      setRotation(currentRotation);

      const now = performance.now();
      const timeDelta = now - lastTime.current;
      if (timeDelta > 0) {
        velocity.current = (moveEvent.clientX - lastX.current) / timeDelta;
      }
      lastX.current = moveEvent.clientX;
      lastTime.current = now;
    };

    const handlePointerUpGlobal = () => {
      isPointerDown.current = false;
      window.removeEventListener("pointermove", handlePointerMoveGlobal);
      window.removeEventListener("pointerup", handlePointerUpGlobal);
    };

    window.addEventListener("pointermove", handlePointerMoveGlobal);
    window.addEventListener("pointerup", handlePointerUpGlobal);
  };

  return (
    <div 
      className="relative w-full aspect-square max-w-[450px] flex items-center justify-center scale-[0.6] xs:scale-75 sm:scale-90 md:scale-95 lg:scale-100 origin-center select-none overflow-visible cursor-grab active:cursor-grabbing py-12"
      onPointerDown={handlePointerDown}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setIsHovered(false);
        isPointerDown.current = false;
      }}
    >
      {/* 3D Scene Wrapper */}
      <div 
        className="w-[200px] h-[260px] relative"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Rotating Carousel container */}
        <div
          className="w-full h-full relative transition-transform duration-100 ease-out"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${rotation}deg)`,
          }}
        >
          {images.map((src, index) => {
            const angleStep = 360 / images.length;
            const angle = index * angleStep;
            return (
              <div
                key={index}
                className="absolute inset-0 rounded-[1.5rem] overflow-hidden border border-white/20 bg-neutral-800 shadow-2xl transition-all duration-300 pointer-events-auto"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(250px)`,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "visible",
                  WebkitBoxReflect: "below 10px linear-gradient(transparent, transparent 65%, rgba(0,0,0,0.15))",
                }}
              >
                <img
                  src={src}
                  alt={`Keith Profile photo ${index + 1}`}
                  draggable={false}
                  className="h-full w-full object-cover filter grayscale contrast-[1.1] brightness-[0.9] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Drag Hint Indicator */}
      <div className="absolute bottom-[-1.5rem] left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#252422]/60 select-none pointer-events-none uppercase">
        <Move className="h-3.5 w-3.5 text-[#EB5E28] animate-pulse" />
        <span>Drag to rotate</span>
      </div>
    </div>
  );
}
