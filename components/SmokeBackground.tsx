"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  driftPhase: number;
  opacity: number;
  hue: "ember" | "ash";
};

export default function SmokeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseX = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = canvas.offsetWidth * devicePixelRatio);
    let height = (canvas.height = canvas.offsetHeight * devicePixelRatio);

    const particleCount = window.innerWidth < 640 ? 26 : 48;
    const particles: Particle[] = Array.from({ length: particleCount }, () =>
      spawn(width, height)
    );

    function spawn(w: number, h: number): Particle {
      return {
        x: Math.random() * w,
        y: h + Math.random() * 200,
        radius: (Math.random() * 1.6 + 0.6) * devicePixelRatio,
        speed: (Math.random() * 0.35 + 0.15) * devicePixelRatio,
        drift: Math.random() * 0.6 + 0.2,
        driftPhase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.5 + 0.15,
        hue: Math.random() > 0.78 ? "ember" : "ash",
      };
    }

    function handleResize() {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * devicePixelRatio;
    }

    function handleMouse(e: MouseEvent) {
      mouseX.current = e.clientX / window.innerWidth - 0.5;
    }

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouse);

    let raf: number;
    let t = 0;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const parallax = mouseX.current * 14 * devicePixelRatio;
        const sway = Math.sin(t * 0.01 + p.driftPhase) * p.drift * 10;
        const px = p.x + sway + parallax;

        ctx.beginPath();
        ctx.arc(px, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "ember"
            ? `rgba(232, 73, 29, ${p.opacity})`
            : `rgba(138, 133, 128, ${p.opacity * 0.7})`;
        ctx.shadowBlur = p.hue === "ember" ? 6 * devicePixelRatio : 0;
        ctx.shadowColor = "rgba(232, 73, 29, 0.5)";
        ctx.fill();

        if (!prefersReducedMotion) {
          p.y -= p.speed;
          p.opacity -= 0.0006;
        }

        if (p.y < -20 || p.opacity <= 0) {
          Object.assign(p, spawn(width, height));
          p.y = height + Math.random() * 40;
        }
      }

      t += 1;
      if (!prefersReducedMotion) {
        raf = requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}