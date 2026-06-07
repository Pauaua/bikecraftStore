"use client";

import { useEffect, useRef } from "react";

// Trail point stored in history
interface TrailPoint {
  x: number;
  y: number;
  rotation: number;
  age: number; // 0 = newest, 1 = oldest
}

const TRAIL_LENGTH = 14;   // number of ghost frames
const TRAIL_SPACING = 3;   // px of movement before adding a new trail point
const MAX_SPEED = 28;      // px/frame at which trail is fully visible

export default function BikeCursor() {
  const wheelRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;
    let prevMouseX = 0, prevMouseY = 0;
    let rotation = 0;
    let hovering = false;
    let clicking = false;
    let raf: number;
    let visible = false;

    // Velocity tracking (smoothed)
    let velocity = 0;

    // Trail history: array of positions with rotation snapshot
    const trail: TrailPoint[] = [];
    let distSinceLastPoint = 0;

    // ─── Resize canvas to viewport ───
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // ─── Mouse events ───
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const dx = e.clientX - prevMouseX;
      const dy = e.clientY - prevMouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Roll wheel: direction = sign of horizontal movement
      rotation += dx * 0.8;

      // Smooth velocity (lerp toward instantaneous speed)
      velocity += (dist - velocity) * 0.25;

      // Add trail point every TRAIL_SPACING px of travel
      distSinceLastPoint += dist;
      if (distSinceLastPoint >= TRAIL_SPACING) {
        distSinceLastPoint = 0;
        trail.push({ x: curX, y: curY, rotation, age: 0 });
        if (trail.length > TRAIL_LENGTH) trail.shift();
      }

      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      if (!visible) {
        curX = mouseX;
        curY = mouseY;
        visible = true;
        if (wheelRef.current) wheelRef.current.style.opacity = "1";
        if (dotRef.current) dotRef.current.style.opacity = "1";
      }
    };

    const onLeave = () => {
      if (wheelRef.current) wheelRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
      visible = false;
    };
    const onEnter = () => {
      if (visible) {
        if (wheelRef.current) wheelRef.current.style.opacity = "1";
        if (dotRef.current) dotRef.current.style.opacity = "1";
      }
    };
    const onInteractEnter = () => { hovering = true; };
    const onInteractLeave = () => { hovering = false; };
    const onMouseDown = () => { clicking = true; };
    const onMouseUp = () => { clicking = false; };

    const attachListeners = () => {
      document.querySelectorAll("a, button, [role='button'], input, textarea, label, select").forEach((el) => {
        el.addEventListener("mouseenter", onInteractEnter);
        el.addEventListener("mouseleave", onInteractLeave);
      });
    };
    attachListeners();
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    // ─── Draw a ghost wheel on canvas ───
    const drawGhostWheel = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      rot: number,
      alpha: number,
      radius: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((rot * Math.PI) / 180);
      ctx.globalAlpha = alpha;

      // Rim
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "#5AAEE8";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Spokes (4 lines through center = 8 spokes)
      ctx.strokeStyle = "#5AAEE8";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 4; i++) {
        const a = (i * 45 * Math.PI) / 180;
        const r = radius - 1;
        ctx.beginPath();
        ctx.moveTo(-r * Math.cos(a), -r * Math.sin(a));
        ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
        ctx.stroke();
      }

      // Hub dot
      ctx.beginPath();
      ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "#2E7DD1";
      ctx.fill();

      ctx.restore();
    };

    // ─── Main animation loop ───
    const tick = () => {
      const ease = hovering ? 0.18 : 0.1;
      curX += (mouseX - curX) * ease;
      curY += (mouseY - curY) * ease;

      // Decay velocity when not moving
      velocity *= 0.88;

      // Speed factor 0–1
      const speedFactor = Math.min(velocity / MAX_SPEED, 1);

      // ── Draw trail on canvas ──
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          trail.forEach((pt, i) => {
            const progress = (i + 1) / trail.length; // 0 = oldest, 1 = newest
            // Alpha: recent points more visible, scaled by speed
            const alpha = progress * progress * speedFactor * 0.55;
            // Radius shrinks toward the tail
            const radius = 6 + progress * 12; // 6px oldest → 18px newest
            drawGhostWheel(ctx, pt.x, pt.y, pt.rotation, alpha, radius);
          });
        }
      }

      // ── Move main wheel ──
      const scale = clicking ? 0.75 : hovering ? 1.55 : 1;
      if (wheelRef.current) {
        wheelRef.current.style.transform =
          `translate(${curX}px, ${curY}px) rotate(${rotation}deg) scale(${scale})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", resizeCanvas);
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Canvas para la estela */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
        style={{ willChange: "transform" }}
      />

      {/* Rueda principal — sigue con lag */}
      <div
        ref={wheelRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] opacity-0"
        style={{ willChange: "transform", transition: "opacity 0.3s ease" }}
      >
        <div style={{ marginLeft: "-22px", marginTop: "-22px" }}>
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: "drop-shadow(0 0 6px rgba(46,125,209,0.45))" }}
          >
            <circle cx="22" cy="22" r="20" stroke="#2E7DD1" strokeWidth="1.5" opacity="0.9" />
            <circle cx="22" cy="22" r="15" stroke="#5AAEE8" strokeWidth="0.6" opacity="0.4" />
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              const x2 = 22 + 19 * Math.cos(angle);
              const y2 = 22 + 19 * Math.sin(angle);
              return (
                <line
                  key={i}
                  x1="22" y1="22"
                  x2={x2} y2={y2}
                  stroke="#5AAEE8"
                  strokeWidth="0.8"
                  opacity="0.65"
                />
              );
            })}
            <circle cx="22" cy="22" r="3.5" fill="#1A4FAF" opacity="0.95" />
            <circle cx="22" cy="22" r="1.5" fill="#90CBF4" />
          </svg>
        </div>
      </div>

      {/* Punto exacto */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] opacity-0"
        style={{ willChange: "transform", transition: "opacity 0.3s ease" }}
      >
        <div style={{
          marginLeft: "-3px", marginTop: "-3px",
          width: "6px", height: "6px",
          borderRadius: "50%",
          background: "#c8a96e",
          boxShadow: "0 0 4px rgba(200,169,110,0.8)",
        }} />
      </div>
    </>
  );
}
