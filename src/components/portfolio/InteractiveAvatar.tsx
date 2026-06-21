"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export function InteractiveAvatar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    let width = container.clientWidth;
    let height = container.clientHeight;

    // 1. Create Scene
    const scene = new THREE.Scene();

    // 2. Create Camera (Matching the exact framing of the reference site)
    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.25; // Zoomed in slightly to frame the character better in the container
    camera.lookAt(0, 5.5, 0); // Focused on the developer model's upper body
    camera.updateProjectionMatrix();

    // 3. Create Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xc7a9ff, 1.2);
    dirLight1.position.set(3, 15, 8);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight2.position.set(-5, 8, -5);
    scene.add(dirLight2);

    // 5. Load GLB Model
    const loader = new GLTFLoader();
    let character: THREE.Group | null = null;
    let headBone: THREE.Object3D | null = null;

    loader.load(
      "/models/character.glb",
      (gltf) => {
        character = gltf.scene;
        scene.add(character);

        // Position character at origin
        character.position.set(0, 0, 0);

        // Find head bone ("spine006" in this specific model skeleton)
        character.traverse((child) => {
          if (child.name === "spine006") {
            headBone = child;
          }
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = false;
            mesh.receiveShadow = false;
            if (mesh.material && !Array.isArray(mesh.material)) {
              mesh.material.precision = "mediump";
            }
          }
        });

        // Set heights of the model chair base matching original logic
        const footR = character.getObjectByName("footR");
        const footL = character.getObjectByName("footL");
        if (footR) footR.position.y = 3.36;
        if (footL) footL.position.y = 3.36;

        setLoaded(true);
      },
      undefined,
      (error) => {
        console.error("Error loading character model:", error);
        setLoaded(true);
      }
    );

    // 6. Mouse movement tracking
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate cursor position relative to window center (-1 to 1)
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 7. Animation rendering loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth lag interpolation
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (headBone) {
        const maxRotation = Math.PI / 6; // Max 30 degree head angle rotation
        
        // Left/Right rotation
        headBone.rotation.y = currentX * maxRotation;
        
        // Up/Down rotation (adjusting range to stay natural)
        const targetRotX = -currentY * maxRotation - 0.2;
        headBone.rotation.x = THREE.MathUtils.clamp(targetRotX, -0.6, 0.2);
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. Size resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-[320px] h-[360px] sm:w-[400px] sm:h-[440px] flex items-center justify-center overflow-visible"
    >
      {/* Background ambient glowing spot */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
        <div className="w-[260px] h-[260px] rounded-full bg-purple-500/[0.08] blur-[50px] animate-pulse" />
      </div>

      {/* Sleek Loader */}
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-neutral-950/20 backdrop-blur-[2px] rounded-[2rem]">
          <div className="w-10 h-10 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
          <span className="text-[10px] text-neutral-400 font-medium tracking-widest uppercase animate-pulse mt-3">
            Initializing 3D Model...
          </span>
        </div>
      )}

      {/* WebGL Canvas */}
      <div className="w-full h-full relative z-10 overflow-hidden rounded-[2rem] border border-white/[0.05] bg-neutral-900/10 backdrop-blur-[2px] shadow-2xl flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </div>
  );
}
