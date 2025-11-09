"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import "@/styles/3d.css";

type Orb = {
  x: number;
  y: number;
  radius: number;
  velocityX: number;
  velocityY: number;
  color: string;
};

const COLORS = [
  "rgba(0, 224, 198, 0.28)",
  "rgba(0, 168, 107, 0.24)",
  "rgba(12, 35, 64, 0.26)",
  "rgba(57, 137, 255, 0.22)",
  "rgba(132, 90, 255, 0.18)",
];

// ✅ Local safeIdle helper — avoids redeclaration issues
function safeIdle(cb: () => void) {
  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    // TypeScript sometimes doesn’t include requestIdleCallback in lib.dom
    (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(cb);
  } else {
    globalThis.setTimeout(cb, 32);
  }
}

const createOrbs = (width: number, height: number): Orb[] => {
  const total = 5;
  return Array.from({ length: total }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 160 + Math.random() * 120,
    velocityX: (Math.random() - 0.5) * 0.3,
    velocityY: (Math.random() - 0.5) * 0.25,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }));
};

const OrbBackground3D = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number>();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let orbs = createOrbs(canvas.clientWidth, canvas.clientHeight);

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth * dpr;
      canvas.height = clientHeight * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      orbs = createOrbs(clientWidth, clientHeight);
    };

    resize();

    const render = () => {
      const { clientWidth, clientHeight } = canvas;
      context.clearRect(0, 0, clientWidth, clientHeight);

      for (const orb of orbs) {
        orb.x += orb.velocityX;
        orb.y += orb.velocityY;

        if (orb.x < -orb.radius) orb.x = clientWidth + orb.radius;
        if (orb.x > clientWidth + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = clientHeight + orb.radius;
        if (orb.y > clientHeight + orb.radius) orb.y = -orb.radius;

        const gradient = context.createRadialGradient(
          orb.x,
          orb.y,
          orb.radius * 0.25,
          orb.x,
          orb.y,
          orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, "rgba(12,35,64,0.05)");

        context.fillStyle = gradient;
        context.beginPath();
        context.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        context.fill();
      }

      frameRef.current = window.requestAnimationFrame(render);
    };

    safeIdle(() => {
      frameRef.current = window.requestAnimationFrame(render);
    });

    window.addEventListener("resize", resize);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return <canvas ref={canvasRef} className="orb-canvas" aria-hidden="true" />;
};

export default OrbBackground3D;