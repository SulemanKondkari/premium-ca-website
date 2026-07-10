"use client";

import React, { useEffect, useRef } from "react";


export default function MinimalHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();

    type Particle = {
      x: number;
      y: number;
      speed: number;
      opacity: number;
      fadeDelay: number;
      fadeStart: number;
      fadingOut: boolean;
    };

    let particles: Particle[] = [];
    let raf = 0;

    const count = () => Math.floor((canvas.width * canvas.height) / 7000);

    const make = (): Particle => {
      const fadeDelay = Math.random() * 600 + 100;
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: Math.random() / 5 + 0.1,
        opacity: 0.7,
        fadeDelay,
        fadeStart: Date.now() + fadeDelay,
        fadingOut: false,
      };
    };

    const reset = (p: Particle) => {
      p.x = Math.random() * canvas.width;
      p.y = Math.random() * canvas.height;
      p.speed = Math.random() / 5 + 0.1;
      p.opacity = 0.7;
      p.fadeDelay = Math.random() * 600 + 100;
      p.fadeStart = Date.now() + p.fadeDelay;
      p.fadingOut = false;
    };

    const init = () => {
      particles = [];
      for (let i = 0; i < count(); i++) particles.push(make());
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y -= p.speed;
        if (p.y < 0) reset(p);
        if (!p.fadingOut && Date.now() > p.fadeStart) p.fadingOut = true;
        if (p.fadingOut) {
          p.opacity -= 0.008;
          if (p.opacity <= 0) reset(p);
        }
        ctx.fillStyle = `rgba(37, 99, 235, ${p.opacity * 0.8})`; // Using a subtle blue accent for CA theme
        ctx.fillRect(p.x, p.y, 0.6, Math.random() * 2 + 1);
      });
      raf = requestAnimationFrame(draw);
    };

    const onResize = () => {
      setSize();
      init();
    };

    window.addEventListener("resize", onResize);
    init();
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="minimal-root w-full relative z-10" id="home">
      <style>{`
.minimal-root, .minimal-root * {
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.minimal-root {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-body), system-ui, -apple-system, Segoe UI, Roboto, Inter, Helvetica, Arial, sans-serif;
}

/* header */
.header {
  position: absolute;
  top: 0; left: 0; right: 0;
  padding: 24px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  z-index: 20;
}
.brand {
  font-size: 16px;
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--foreground);
  text-decoration: none;
}
.cta {
  height: 40px;
  padding: 0 20px;
  border-radius: 9999px;
  background: var(--foreground);
  color: var(--background);
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: opacity 0.2s;
  cursor: pointer;
  border: none;
}
.cta:hover { opacity: 0.9; }

/* hero center */
.hero {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  text-align: center;
  pointer-events: none;
  z-index: 10;
}
.kicker {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-foreground);
  margin-bottom: 16px;
  font-weight: 600;
}
.title {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: clamp(36px, 6vw, 76px);
  line-height: 1.05;
  margin: 0;
  color: var(--foreground);
  text-shadow: none;
  letter-spacing: -0.02em;
}
.title span {
  color: var(--accent);
}
.subtitle {
  margin-top: 24px;
  font-size: clamp(15px, 2vw, 19px);
  color: var(--muted-foreground);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

/* accent lines container */
.accent-lines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 5;
}

/* base line visuals */
.hline, .vline {
  position: absolute;
  background: var(--foreground);
  opacity: .15;
  will-change: transform, opacity;
}

/* horizontal lines */
.hline {
  height: 1px; left: 0; right: 0;
  transform: scaleX(0);
  transform-origin: 50% 50%;
  animation: drawX 1000ms cubic-bezier(.22,.61,.36,1) forwards;
}
.hline:nth-child(1){ top: 25%; animation-delay: 150ms; }
.hline:nth-child(2){ top: 50%; animation-delay: 300ms; }
.hline:nth-child(3){ top: 75%; animation-delay: 450ms; }

/* vertical lines */
.vline {
  width: 1px; top: 0; bottom: 0;
  transform: scaleY(0);
  transform-origin: 50% 0%;
  animation: drawY 1200ms cubic-bezier(.22,.61,.36,1) forwards;
}
.vline:nth-child(4){ left: 20%; animation-delay: 500ms; }
.vline:nth-child(5){ left: 50%; animation-delay: 700ms; }
.vline:nth-child(6){ left: 80%; animation-delay: 900ms; }

/* subtle gradient shimmer while drawing */
.hline::after, .vline::after{
  content:"";
  position:absolute;
  inset:0;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  opacity:0;
  animation: shimmer 1200ms ease-out forwards;
}
.hline:nth-child(1)::after{ animation-delay: 150ms; }
.hline:nth-child(2)::after{ animation-delay: 300ms; }
.hline:nth-child(3)::after{ animation-delay: 450ms; }
.vline:nth-child(4)::after{ animation-delay: 500ms; }
.vline:nth-child(5)::after{ animation-delay: 700ms; }
.vline:nth-child(6)::after{ animation-delay: 900ms; }

/* keyframes */
@keyframes drawX {
  0% { transform: scaleX(0); opacity: 0; }
  60% { opacity: .3; }
  100% { transform: scaleX(1); opacity: .15; }
}
@keyframes drawY {
  0% { transform: scaleY(0); opacity: 0; }
  60% { opacity: .3; }
  100% { transform: scaleY(1); opacity: .15; }
}
@keyframes shimmer {
  0% { opacity: .0; }
  30% { opacity: .3; }
  100% { opacity: 0; }
}

/* canvas */
.particleCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 1;
  z-index: 1;
}

/* footer section (copy) */
.content {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  padding: 32px 24px;
  border-top: 1px solid var(--border);
  display: grid;
  place-items: center;
  text-align: center;
  gap: 8px;
  z-index: 20;
  background: var(--background);
}
.content .tag {
  font-size: 12px;
  color: var(--muted-foreground);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 600;
}
.content .heading {
  font-size: 20px;
  font-weight: 600;
  color: var(--foreground);
  font-family: var(--font-heading);
}
.content .desc {
  font-size: 14px;
  color: var(--muted-foreground);
  max-width: 680px;
  line-height: 1.5;
}
      `}</style>

      {/* Header is handled by the main Navbar, keeping it minimal or removing it entirely. 
          Actually, since the main layout has a Navbar, we can omit this header to avoid duplication,
          but let's keep it if they want it specifically here, or we just remove the header from this component.
          Let's remove the header as the Next.js site already has one. */}

      {/* Particles */}
      <canvas ref={canvasRef} className="particleCanvas" />

      {/* Accent Lines (now animated on mount) */}
      <div className="accent-lines">
        <div className="hline" />
        <div className="hline" />
        <div className="hline" />
        <div className="vline" />
        <div className="vline" />
        <div className="vline" />
      </div>

      {/* Hero */}
      <main className="hero">
        <div className="px-6">
          <div className="kicker">PREMIUM CA SERVICES</div>
          <h1 className="title">Trusted Financial<br/><span>Experts.</span></h1>
          <p className="subtitle">Helping startups, SMEs, and enterprises simplify taxation, audit, compliance, and financial strategy with precision.</p>
        </div>
      </main>

      {/* Bottom content */}
      <section className="content">
        <div className="tag">Designed for focus</div>
        <div className="heading">Compliance. Audit. Strategy.</div>
        <p className="desc">
          Start with sensible defaults, ship without the noise, and scale your business with confidence. We navigate the complex regulatory landscapes so you don&apos;t have to.
        </p>
      </section>
    </section>
  );
}
