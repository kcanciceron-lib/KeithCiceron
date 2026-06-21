"use client";

import { useEffect, useRef, useState } from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiMysql,
  SiFirebase,
  SiFigma,
  SiGit,
  SiGithub,
  SiVercel,
  SiSupabase,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbApi, TbBrandAdobePhotoshop } from "react-icons/tb";
import {
  TestTube,
  Bug,
  Bot,
  Palette,
} from "lucide-react";

// Configuration of skills with their icons and brand colors for hover transitions
const SKILL_NODES = [
  // Frontend
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  // Backend
  { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { name: "REST API", Icon: TbApi, color: "#3ECF8E" },
  // Database
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
  // Design
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Photoshop", Icon: TbBrandAdobePhotoshop, color: "#31A8FF" },
  // Tools & DevOps
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "GitHub", Icon: SiGithub, color: "#FAFAFA" },
  { name: "Vercel", Icon: SiVercel, color: "#FAFAFA" },
  { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E" },
  { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
  // Additional Skills
  { name: "QA Testing", Icon: TestTube, color: "#A3A3A3" },
  { name: "Debugging", Icon: Bug, color: "#FF5722" },
  { name: "AI-assisted Dev", Icon: Bot, color: "#9C27B0" },
  { name: "UI/UX Design", Icon: Palette, color: "#EC4899" },
];

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function IconCloud() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [radius, setRadius] = useState(170);

  // 3D Rotation State
  const rotationRef = useRef({
    rx: 0,
    ry: 0,
    vx: 0.003, // Initial spin speed X
    vy: 0.003, // Initial spin speed Y
    isDragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
  });

  const pointsRef = useRef<Point3D[]>([]);
  const edgesRef = useRef<[number, number][]>([]);
  const ringsRef = useRef<Point3D[][]>([]);

  // Adjust radius responsively based on container size or window size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setRadius(140);
      } else {
        setRadius(245);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Generate 3D coordinates for nodes and latitude/longitude rings
  useEffect(() => {
    const points: Point3D[] = [];
    const N = SKILL_NODES.length;

    // 1. Generate node coordinates uniformly using Fibonacci sphere algorithm
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / N);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      points.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      });
    }
    pointsRef.current = points;

    // 2. Precalculate edges based on proximity of points on the unit sphere
    const edges: [number, number][] = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dz = points[i].z - points[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        
        // Connect points that are within a distance threshold on the unit sphere
        if (dist < 0.65) {
          edges.push([i, j]);
        }
      }
    }
    edgesRef.current = edges;

    // 3. Precalculate coordinates for 3D globe grid rings (Latitude and Longitude circles)
    const rings: Point3D[][] = [];
    const pointsPerRing = 45;

    // Latitude rings (horizontal slices at different Y elevations)
    const latAngles = [Math.PI / 6, Math.PI / 3, Math.PI / 2, (2 * Math.PI) / 3, (5 * Math.PI) / 6];
    latAngles.forEach((phi) => {
      const ring: Point3D[] = [];
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);
      for (let k = 0; k <= pointsPerRing; k++) {
        const theta = (k * 2 * Math.PI) / pointsPerRing;
        ring.push({
          x: sinPhi * Math.cos(theta),
          y: cosPhi,
          z: sinPhi * Math.sin(theta),
        });
      }
      rings.push(ring);
    });

    // Longitude rings (vertical lines crossing the poles at different angles)
    const lonAngles = [0, Math.PI / 6, Math.PI / 3, Math.PI / 2, (2 * Math.PI) / 3, (5 * Math.PI) / 6];
    lonAngles.forEach((alpha) => {
      const ring: Point3D[] = [];
      for (let k = 0; k <= pointsPerRing; k++) {
        const theta = (k * 2 * Math.PI) / pointsPerRing;
        ring.push({
          x: Math.cos(alpha) * Math.cos(theta),
          y: Math.sin(theta),
          z: Math.sin(alpha) * Math.cos(theta),
        });
      }
      rings.push(ring);
    });

    ringsRef.current = rings;
  }, []);

  // Drag Interaction Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const state = rotationRef.current;
    state.isDragging = true;
    state.startX = e.clientX;
    state.startY = e.clientY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const state = rotationRef.current;
    if (!state.isDragging) return;

    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;

    // Update rotation angles directly
    state.ry += dx * 0.005;
    state.rx -= dy * 0.005;

    // Set rotation velocity for inertia
    state.vx = dx * 0.005;
    state.vy = -dy * 0.005;

    state.lastX = e.clientX;
    state.lastY = e.clientY;
  };

  const handleMouseUpOrLeave = () => {
    rotationRef.current.isDragging = false;
  };

  // Touch handlers for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 0) return;
    const state = rotationRef.current;
    state.isDragging = true;
    state.startX = e.touches[0].clientX;
    state.startY = e.touches[0].clientY;
    state.lastX = e.touches[0].clientX;
    state.lastY = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const state = rotationRef.current;
    if (!state.isDragging || e.touches.length === 0) return;

    const dx = e.touches[0].clientX - state.lastX;
    const dy = e.touches[0].clientY - state.lastY;

    state.ry += dx * 0.005;
    state.rx -= dy * 0.005;

    state.vx = dx * 0.005;
    state.vy = -dy * 0.005;

    state.lastX = e.touches[0].clientX;
    state.lastY = e.touches[0].clientY;
  };

  // Main 3D Animation & Rendering Loop
  useEffect(() => {
    let animationId: number;

    const updateAndRender = () => {
      const state = rotationRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");

      if (!canvas || !ctx || pointsRef.current.length === 0) {
        animationId = requestAnimationFrame(updateAndRender);
        return;
      }

      // Sync canvas dimensions
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
      }

      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Apply friction/decay when not dragging, or constant drift
      if (!state.isDragging) {
        state.vx *= 0.95;
        state.vy *= 0.95;
        
        // Auto-rotation speed + drag inertia
        state.ry += state.vx + 0.0015;
        state.rx += state.vy + 0.001;
      }

      const cosX = Math.cos(state.rx);
      const sinX = Math.sin(state.rx);
      const cosY = Math.cos(state.ry);
      const sinY = Math.sin(state.ry);

      // Camera focal length/depth for perspective projection
      const cameraDepth = 350;

      // Project all points to 3D rotated space and then 2D screen space
      const projected = pointsRef.current.map((pt) => {
        const px = pt.x * radius;
        const py = pt.y * radius;
        const pz = pt.z * radius;

        // Rotate around Y axis (Yaw)
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;

        // Rotate around X axis (Pitch)
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        // Perspective scale factor
        const scale = cameraDepth / (cameraDepth + z2);
        
        const sx = x1 * scale + cx;
        const sy = y2 * scale + cy;

        return { sx, sy, z: z2, scale };
      });

      // 1. Draw Globe Grid Rings (Latitude and Longitude grid lines)
      ringsRef.current.forEach((ring) => {
        for (let k = 0; k < ring.length - 1; k++) {
          const ptA = ring[k];
          const ptB = ring[k + 1];

          // Pt A Rotation & Projection
          const ax = ptA.x * radius;
          const ay = ptA.y * radius;
          const az = ptA.z * radius;
          const ax1 = ax * cosY - az * sinY;
          const az1 = ax * sinY + az * cosY;
          const ay2 = ay * cosX - az1 * sinX;
          const az2 = ay * sinX + az1 * cosX;
          const aScale = cameraDepth / (cameraDepth + az2);
          const asx = ax1 * aScale + cx;
          const asy = ay2 * aScale + cy;

          // Pt B Rotation & Projection
          const bx = ptB.x * radius;
          const by = ptB.y * radius;
          const bz = ptB.z * radius;
          const bx1 = bx * cosY - bz * sinY;
          const bz1 = bx * sinY + bz * cosY;
          const by2 = by * cosX - bz1 * sinX;
          const bz2 = by * sinX + bz1 * cosX;
          const bScale = cameraDepth / (cameraDepth + bz2);
          const bsx = bx1 * bScale + cx;
          const bsy = by2 * bScale + cy;

          const avgZ = (az2 + bz2) / 2;
          const normalizedZ = (avgZ + radius) / (2 * radius); // 0 to 1
          
          // Latitude/Longitude lines form the actual globe structure (highly visible in the front)
          const opacity = Math.max(0.02, (1 - normalizedZ) * 0.28); 

          ctx.beginPath();
          ctx.moveTo(asx, asy);
          ctx.lineTo(bsx, bsy);
          ctx.strokeStyle = `rgba(37, 36, 34, ${opacity})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      });

      // 2. Draw Node Connection Edges
      edgesRef.current.forEach(([i, j]) => {
        const ptA = projected[i];
        const ptB = projected[j];

        const avgZ = (ptA.z + ptB.z) / 2;
        const normalizedZ = (avgZ + radius) / (2 * radius); // 0 to 1
        const opacity = Math.max(0.02, (1 - normalizedZ) * 0.16); // slightly brighter than grid lines

        ctx.beginPath();
        ctx.moveTo(ptA.sx, ptA.sy);
        ctx.lineTo(ptB.sx, ptB.sy);
        ctx.strokeStyle = `rgba(37, 36, 34, ${opacity})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      });

      // 3. Update DOM Elements Position & Scale for 3D illusion
      projected.forEach((pt, index) => {
        const el = nodeRefs.current[index];
        if (!el) return;

        // Calculate opacity based on Z depth: front is clear, back fades out
        const normalizedZ = (pt.z + radius) / (2 * radius); // 0 to 1
        const opacity = Math.max(0.12, (1 - normalizedZ) * 0.8 + 0.12); // ranges from 0.12 to 0.92

        // Move, scale, and sort DOM tags using translate3d & transform
        el.style.transform = `translate3d(${pt.sx - cx}px, ${pt.sy - cy}px, 0) scale(${pt.scale * 0.85})`;
        el.style.opacity = `${opacity}`;
        el.style.zIndex = `${Math.round(1000 - pt.z)}`;

        // Fade out label as it goes to the back to reduce visual clutter. Keep active on hover.
        const labelEl = el.querySelector(".node-label") as HTMLSpanElement;
        if (labelEl) {
          const isHovered = el.matches(":hover");
          const labelOpacity = isHovered ? 1 : (pt.z < 0 ? (1 - pt.z / -radius) : 0);
          labelEl.style.opacity = `${labelOpacity}`;
        }

        // Only make elements in the front half interactive to prevent clicking nodes through the globe
        if (pt.z < 10) {
          el.style.pointerEvents = "auto";
        } else {
          el.style.pointerEvents = "none";
        }
      });

      animationId = requestAnimationFrame(updateAndRender);
    };

    animationId = requestAnimationFrame(updateAndRender);
    return () => cancelAnimationFrame(animationId);
  }, [radius]);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUpOrLeave}
      className="relative flex h-[360px] w-[360px] sm:h-[560px] sm:w-[560px] items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-visible"
    >
      {/* 3D lines are rendered here */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full pointer-events-none"
      />

      {/* Tech logos with labels are rendered here as DOM elements */}
      {SKILL_NODES.map((node, index) => {
        const Icon = node.Icon;
        return (
          <div
            key={node.name}
            ref={(el) => {
              nodeRefs.current[index] = el;
            }}
            className="globe-node absolute flex flex-col items-center gap-1.5 transition-colors duration-300 group"
            style={{
              left: "50%",
              top: "50%",
              // Pass the brand color via CSS custom property to be used in Tailwind/CSS transitions
              "--brand-color": node.color,
            } as React.CSSProperties}
          >
            {/* The icon turns from muted gray to brand color on hover */}
            <div className="text-neutral-600 group-hover:text-[var(--brand-color)] transition-colors duration-300 drop-shadow-md">
              <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
            </div>
            
            {/* Label below the icon - dynamically faded in/out based on 3D depth */}
            <span className="node-label text-[7px] sm:text-[8px] font-mono font-bold tracking-widest text-neutral-500 group-hover:text-[var(--brand-color)] uppercase transition-all duration-300 pointer-events-none">
              {node.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
