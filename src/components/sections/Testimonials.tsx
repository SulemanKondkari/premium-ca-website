"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote: "Premium CA replaced three different advisory firms in our stack and cut our audit cycle from two weeks to two days. It feels like the service was designed by people who actually understand operations.",
    name: "Amelia Chen",
    role: "Head of Finance",
    company: "Northwind Labs",
    rating: 5,
    color: "#00C896",
    initials: "AC"
  },
  {
    quote: "The attention to detail is unreal. Every compliance check feels considered, every tax strategy is where my board expects it to be. It's the first firm in years that I've genuinely recommended to friends.",
    name: "Marcus Okafor",
    role: "CFO",
    company: "Paperkite Studio",
    rating: 5,
    color: "#2563EB",
    initials: "MO"
  },
  {
    quote: "We onboarded 140 employees onto their payroll systems in a week with almost no friction. The learning curve is basically a gentle slope — which is not something I say about financial software, ever.",
    name: "Priya Raman",
    role: "VP Operations",
    company: "Helix & Co.",
    rating: 5,
    color: "#0B1F3A",
    initials: "PR"
  },
  {
    quote: "I've tried every advisory firm in this category. They are the only ones that respect how founders actually think. Their strategic layer is years ahead.",
    name: "Jonas Weber",
    role: "Managing Director",
    company: "Fieldnotes",
    rating: 5,
    color: "#00C896",
    initials: "JW"
  },
  {
    quote: "Our investors asked what changed in Q3. I showed them our new tax optimization strategy. Margins, velocity, morale — all up. It's rare that a single firm moves metrics like that.",
    name: "Sofia Alvarez",
    role: "CEO",
    company: "Meridian Health",
    rating: 5,
    color: "#2563EB",
    initials: "SA"
  }
];

const logos = ["NORTHWIND", "PAPERKITE", "HELIX", "FIELDNOTES", "MERIDIAN", "OBSIDIAN", "LUMEN", "ATLAS"];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const INTERVAL = 5500;

  const total = testimonials.length;
  const lastTick = useRef<number>(0);
  const elapsed = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % total);
    resetTimer();
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + total) % total);
    resetTimer();
  };

  const resetTimer = () => {
    elapsed.current = 0;
    setProgress(0);
    lastTick.current = performance.now();
  };

  useEffect(() => {
    const loop = (now: number) => {
      if (!lastTick.current) lastTick.current = now;
      const dt = now - lastTick.current;
      lastTick.current = now;

      if (!paused) {
        elapsed.current += dt;
        const pct = Math.min(100, (elapsed.current / INTERVAL) * 100);
        setProgress(pct);

        if (elapsed.current >= INTERVAL) {
          setCurrent((c) => (c + 1) % total);
          elapsed.current = 0;
          setProgress(0);
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [paused, total]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { next(); }
      if (e.key === "ArrowLeft") { prev(); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getPositionClass = (index: number) => {
    let diff = index - current;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    if (diff === 0) return "pos-center";
    if (diff === -1) return "pos-left";
    if (diff === 1) return "pos-right";
    if (diff < 0) return "pos-far-left";
    return "pos-far-right";
  };

  // Touch Swipe Handling
  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <section className="relative bg-background text-foreground overflow-hidden py-16 md:py-24">
      <style>{`
        /* Stage */
        .stage {
          perspective: 1600px;
          perspective-origin: 50% 40%;
        }
        .track {
          transform-style: preserve-3d;
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .card-3d {
          transform-style: preserve-3d;
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 700ms cubic-bezier(0.22, 1, 0.36, 1),
                      filter 700ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
          backface-visibility: hidden;
        }
        .card-face {
          background: linear-gradient(180deg, var(--card) 0%, var(--background) 100%);
          border: 1px solid var(--border);
          border-radius: calc(var(--radius) * 2);
          box-shadow:
            0 1px 0 rgba(255,255,255,0.1) inset,
            0 30px 60px -30px rgba(0, 0, 0, 0.1),
            0 18px 36px -18px rgba(37, 99, 235, 0.05);
          position: relative;
          overflow: hidden;
        }
        .card-face::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(120% 80% at 0% 0%, rgba(37,99,235,0.04), transparent 55%);
          pointer-events: none;
        }

        /* Positions */
        .pos-center { transform: translateX(0) translateZ(0) rotateY(0deg); opacity: 1; filter: none; z-index: 3; }
        .pos-left   { transform: translateX(-78%) translateZ(-180px) rotateY(28deg); opacity: 0.55; filter: blur(1px) saturate(0.9); z-index: 2; pointer-events: none; }
        .pos-right  { transform: translateX(78%)  translateZ(-180px) rotateY(-28deg); opacity: 0.55; filter: blur(1px) saturate(0.9); z-index: 2; pointer-events: none; }
        .pos-far-left  { transform: translateX(-140%) translateZ(-320px) rotateY(40deg); opacity: 0; z-index: 1; pointer-events: none; }
        .pos-far-right { transform: translateX(140%)  translateZ(-320px) rotateY(-40deg); opacity: 0; z-index: 1; pointer-events: none; }

        @media (max-width: 768px) {
          .pos-left  { transform: translateX(-62%) translateZ(-120px) rotateY(22deg); opacity: 0.35; }
          .pos-right { transform: translateX(62%)  translateZ(-120px) rotateY(-22deg); opacity: 0.35; }
        }

        /* Quote mark */
        .quote-mark {
          font-family: var(--font-heading);
          font-size: 9rem;
          line-height: 0.7;
          color: var(--accent);
          opacity: 0.3;
          position: absolute;
          top: 1.5rem; left: 1.5rem;
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .quote-mark { font-size: 6rem; }
        }

        /* Ticker */
        .ticker {
          display: flex;
          gap: 3rem;
          animation: scroll 32s linear infinite;
        }
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* Float */
        @keyframes floaty {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .floaty { animation: floaty 6s ease-in-out infinite; }
      `}</style>

      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full blur-[60px] opacity-30" style={{ width: 520, height: 520, background: 'var(--accent)', top: -120, left: -120 }} />
        <div className="absolute rounded-full blur-[60px] opacity-20" style={{ width: 460, height: 460, background: 'var(--success)', bottom: -140, right: -80 }} />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Header Label */}
        <div className="px-6 md:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-muted/50 text-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
            Trusted by 1,200+ businesses worldwide
          </div>
          <h2 className="mt-5 text-4xl md:text-6xl font-heading font-bold tracking-tight leading-[1.05]">
            Loved by the visionaries <br className="hidden md:block"/>who <span className="text-accent italic font-light">build the future.</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base md:text-lg text-muted-foreground">
            Real stories from founders, CFOs, and operators scaling with Premium CA every day.
          </p>
        </div>

        {/* Carousel Stage */}
        <div className="w-full flex flex-col items-center justify-center px-4 md:px-8 pt-10 md:pt-14 pb-6">
          <div 
            className="stage relative w-full max-w-6xl h-[460px] md:h-[500px] flex items-center justify-center"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="track relative w-full h-full flex items-center justify-center">
              {testimonials.map((t, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "card-3d absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,560px)]",
                    getPositionClass(i)
                  )}
                >
                  <div className="card-face p-7 md:p-10 floaty bg-card text-card-foreground">
                    <div className="quote-mark">&quot;</div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-0.5 mb-5">
                        {Array.from({ length: t.rating }).map((_, k) => (
                          <Star key={k} className="w-5 h-5 fill-[#e0a53a] text-[#e0a53a]" />
                        ))}
                      </div>
                      <p className="text-lg md:text-xl leading-relaxed tracking-tight font-medium">
                        <span className="font-heading italic text-2xl md:text-[1.7rem] text-accent mr-1">&quot;</span>
                        {t.quote}
                        <span className="font-heading italic text-2xl md:text-[1.7rem] text-accent ml-1">&quot;</span>
                      </p>
                      <div className="mt-7 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div 
                            className="p-[2px] rounded-full"
                            style={{ background: `conic-gradient(from 180deg, ${t.color}, var(--muted), ${t.color})` }}
                          >
                            <div 
                              className="w-11 h-11 rounded-full grid place-items-center text-white font-semibold text-sm"
                              style={{ background: t.color }}
                            >
                              {t.initials}
                            </div>
                          </div>
                          <div>
                            <div className="font-semibold text-sm leading-tight">{t.name}</div>
                            <div className="text-xs mt-0.5 text-muted-foreground">{t.role} · {t.company}</div>
                          </div>
                        </div>
                        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border border-border bg-muted/50 text-foreground">
                          <Check className="w-3 h-3 text-success" strokeWidth={3} />
                          Verified
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 md:mt-8 flex items-center gap-5">
            <button 
              onClick={prev}
              className="w-11 h-11 grid place-items-center rounded-full bg-card border border-border text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent shadow-sm" 
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center gap-3 min-w-[220px]">
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrent(i);
                      resetTimer();
                    }}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      i === current ? "w-6 bg-accent" : "w-1.5 bg-border hover:bg-muted-foreground"
                    )}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <div className="h-0.5 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent transition-all ease-linear" 
                  style={{ width: `${progress}%`, transitionDuration: '60ms' }}
                />
              </div>
            </div>

            <button 
              onClick={next}
              className="w-11 h-11 grid place-items-center rounded-full bg-card border border-border text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent shadow-sm" 
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Stats Grid */}
          <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 px-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold tracking-tight">4.9<span className="italic font-light text-lg align-top ml-1 text-accent">/5</span></div>
              <div className="text-xs mt-1 uppercase tracking-wider text-muted-foreground">Average rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold tracking-tight">1,218</div>
              <div className="text-xs mt-1 uppercase tracking-wider text-muted-foreground">Verified reviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold tracking-tight">98<span className="italic font-light text-lg align-top text-muted-foreground">%</span></div>
              <div className="text-xs mt-1 uppercase tracking-wider text-muted-foreground">Would recommend</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold tracking-tight">NPS 74</div>
              <div className="text-xs mt-1 uppercase tracking-wider text-muted-foreground">World-class score</div>
            </div>
          </div>
        </div>

        {/* Logo ticker */}
        <div className="relative mt-8 md:mt-12 w-full border-t border-border overflow-hidden pt-4 pb-6">
          <div className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Trusted by modern companies
          </div>
          <div className="relative w-full max-w-7xl mx-auto">
            <div className="ticker flex w-max">
              <div className="flex gap-12 items-center shrink-0 pr-12">
                {logos.map((name, idx) => (
                  <div key={`a-${idx}`} className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md border border-border bg-muted flex items-center justify-center">
                      <span className="font-bold text-[10px] text-foreground">{name.charAt(0)}</span>
                    </div>
                    <span className="font-semibold tracking-wide text-sm text-foreground/70">{name}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-12 items-center shrink-0 pr-12">
                {logos.map((name, idx) => (
                  <div key={`b-${idx}`} className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md border border-border bg-muted flex items-center justify-center">
                      <span className="font-bold text-[10px] text-foreground">{name.charAt(0)}</span>
                    </div>
                    <span className="font-semibold tracking-wide text-sm text-foreground/70">{name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-24 pointer-events-none bg-gradient-to-r from-background to-transparent" />
            <div className="absolute inset-y-0 right-0 w-24 pointer-events-none bg-gradient-to-l from-background to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
