"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import "@/styles/3d.css";

const ParticleArrows = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number>();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth;
      canvas.height = clientHeight;
    };

    resize();

    const particles: Array<{ x: number; y: number; opacity: number }> = [];
    let tick = 0;

    const render = () => {
      const { width, height } = canvas;
      context.clearRect(0, 0, width, height);

      if (tick % 15 === 0 && particles.length < 40) {
        particles.push({
          x: -40,
          y: height * (0.3 + Math.random() * 0.4),
          opacity: 0.15 + Math.random() * 0.1,
        });
      }

      for (const particle of particles) {
        particle.x += 1.5;
        particle.opacity *= 0.996;

        const gradient = context.createLinearGradient(
          particle.x - 30,
          particle.y,
          particle.x + 120,
          particle.y
        );
        gradient.addColorStop(0, `rgba(0, 224, 198, ${particle.opacity})`);
        gradient.addColorStop(1, "rgba(0, 168, 107, 0)");

        context.strokeStyle = gradient;
        context.lineWidth = 1.2;
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(particle.x + 140, particle.y);
        context.stroke();
      }

      while (particles.length && particles[0].x > width + 200) {
        particles.shift();
      }

      tick += 1;
      frameRef.current = window.requestAnimationFrame(render);
    };

    frameRef.current = window.requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  if (reduceMotion) {
    return (
      <div
        aria-hidden
        className="particle-layer"
        style={{
          background:
            "linear-gradient(120deg, rgba(0,224,198,0.18), transparent), linear-gradient(300deg, rgba(0,168,107,0.18), transparent)",
        }}
      />
    );
  }

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
};

export default ParticleArrows;

