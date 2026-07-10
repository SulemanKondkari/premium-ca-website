"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const phases = [
  {
    num: "01",
    name: "Discover",
    tag: "DISCOVER · WK 1–2",
    dur: "2 wks",
    lead: "Research lead",
    team: "3 people",
    check: "Insight review",
    risk: "Low",
    quote: '"The fastest way to a wrong product is to skip the part where you listen."',
    pct: 8,
    next: "Define",
    desc: "We start by understanding the terrain — your customers' frictions, your team's inherited assumptions, the competitive weather. The output isn't a deck; it's a shared mental model that the rest of the engagement leans on.",
    list: [
      "Stakeholder interviews — 6 to 10, recorded",
      "Product & analytics audit",
      "Competitive teardown (3 peers)",
      "Field research — 5 user sessions",
    ],
    tags: ["Insight map", "Assumption log", "Opportunity brief"],
  },
  {
    num: "02",
    name: "Define",
    tag: "DEFINE · WK 2–3",
    dur: "1 wk",
    lead: "Strategy lead",
    team: "2 people",
    check: "Scope sign-off",
    risk: "Med",
    quote: '"Constraints aren\'t limits. They\'re the shape of the work."',
    pct: 22,
    next: "Design",
    desc: "With the landscape mapped, we narrow. We agree on a problem statement sharp enough to argue with, a scope honest enough to plan against, and success metrics that won't move when the calendar gets tight.",
    list: [
      "Problem framing workshop",
      "Scope & constraint matrix",
      "North-star & leading metrics",
      "Risk register & mitigations",
    ],
    tags: ["One-page strategy", "Roadmap v0", "Success scorecard"],
  },
  {
    num: "03",
    name: "Design",
    tag: "DESIGN · WK 3–7",
    dur: "4 wks",
    lead: "Design lead",
    team: "4 people",
    check: "Prototype review",
    risk: "Med",
    quote: '"A system is just a thousand small decisions that agree with each other."',
    pct: 55,
    next: "Develop",
    desc: "This is the longest phase on purpose. We move fast through divergent concepts, then slow down for the system that will outlive the launch — tokens, components, motion, voice. Everything gets pressure-tested with real users before a line of production code.",
    list: [
      "Concept exploration — 3 directions",
      "Flow & wireframe validation",
      "Visual system & component library",
      "Prototype testing — 2 rounds",
    ],
    tags: ["Hi-fi prototype", "Design system v1", "Motion spec"],
  },
  {
    num: "04",
    name: "Develop",
    tag: "DEVELOP · WK 7–11",
    dur: "4 wks",
    lead: "Eng lead",
    team: "5 people",
    check: "Beta demo",
    risk: "Med",
    quote: '"Parity with the design is the floor, not the ceiling."',
    pct: 85,
    next: "Deliver",
    desc: "We ship in slices, not silos. Designers and engineers share a backlog, review in the same pull requests, and demo against the prototype weekly. The goal isn't just parity with the Figma — it's a codebase your team will want to inherit.",
    list: [
      "Component implementation",
      "Weekly design–eng reviews",
      "Accessibility & perf QA",
      "Internal beta & dogfooding",
    ],
    tags: ["Production build", "QA report", "Handoff docs"],
  },
  {
    num: "05",
    name: "Deliver",
    tag: "DELIVER · WK 11–12",
    dur: "1 wk",
    lead: "PM + Eng",
    team: "4 people",
    check: "Launch retro",
    risk: "Low",
    quote: '"Launch day is the first day you can finally learn the truth."',
    pct: 100,
    next: "Discover",
    desc: "We don't disappear at the finish line. Launch day is instrumented, the rollout is staged, and we sit with you for the first two weeks of real traffic — watching the metrics we agreed on in Define, ready to trim what doesn't hold.",
    list: [
      "Staged rollout plan",
      "Launch comms & changelog",
      "Post-launch retro",
      "30-day iteration backlog",
    ],
    tags: ["Live product", "Metrics dashboard", "Iteration plan"],
  },
];

export default function Process() {
  const [activePhase, setActivePhase] = useState(0);

  const nextPhase = () => {
    setActivePhase((prev) => (prev + 1) % phases.length);
  };

  const prevPhase = () => {
    setActivePhase((prev) => (prev - 1 + phases.length) % phases.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextPhase();
      if (e.key === "ArrowLeft") prevPhase();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activeData = phases[activePhase];

  return (
    <section className="py-24 bg-background text-foreground relative overflow-hidden">
      {/* Hero / Intro within the section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                § 02 — PROCESS
              </span>
              <span className="h-px flex-1 max-w-[120px] bg-border"></span>
              <span className="font-mono text-xs text-muted-foreground">
                05 phases · ~12 weeks
              </span>
            </div>
            <h2 className="font-heading font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              How a vague<br />
              idea becomes a<br />
              <span className="italic font-normal">considered</span> product.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end">
            <p className="text-[15px] leading-relaxed text-muted-foreground max-w-sm">
              We don&apos;t believe in fixed recipes, but we do believe in rhythm. Every engagement moves through five phases — each with its own questions, artifacts, and definition of &quot;done.&quot; Below, the shape of the work.
            </p>
            <div className="mt-7 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
              <span className="font-mono">Currently accepting Q3 partnerships</span>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Rail */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 pb-4">
        <div className="relative">
          {/* Horizontal Rail line for desktop */}
          <div 
            className="absolute left-0 right-0 top-[34px] h-px hidden md:block"
            style={{
              background: "linear-gradient(to right, transparent, var(--border) 8%, var(--border) 92%, transparent)"
            }}
          />

          <ol className="grid grid-cols-2 md:grid-cols-5 gap-y-10 md:gap-y-0 relative z-10">
            {phases.map((phase, idx) => {
              const isActive = activePhase === idx;
              return (
                <li 
                  key={idx}
                  className="group cursor-pointer flex flex-col items-center md:items-start text-center md:text-left"
                  onClick={() => setActivePhase(idx)}
                >
                  <div className="relative flex items-center md:block">
                    <div 
                      className={cn(
                        "relative z-10 w-[68px] h-[68px] rounded-full border flex items-center justify-center font-heading text-2xl transition-all duration-500 ease-in-out",
                        isActive 
                          ? "bg-foreground text-background scale-110 shadow-[0_0_0_6px_rgba(37,99,235,0.12)] border-foreground" 
                          : "bg-muted border-border text-muted-foreground group-hover:scale-105"
                      )}
                    >
                      <span 
                        className={cn(
                          "absolute inset-0 rounded-full border border-accent transition-all duration-500",
                          isActive ? "scale-150 opacity-0" : "opacity-40"
                        )}
                      />
                      {phase.num}
                    </div>
                  </div>
                  <div className="mt-5 md:pl-1">
                    <div 
                      className={cn(
                        "font-mono text-[11px] tracking-[0.18em] mb-1.5 transition-colors duration-300",
                        isActive ? "text-accent" : "text-muted-foreground"
                      )}
                    >
                      PHASE {phase.num}
                    </div>
                    <div 
                      className={cn(
                        "font-heading text-xl md:text-[22px] leading-tight transition-colors duration-300",
                        isActive ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {phase.name}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Detail Panels & Meta Card */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          
          {/* Left: Narrative Panel */}
          <div className="lg:col-span-7">
            <div className="relative min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.article 
                  key={activePhase}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="flex items-baseline gap-4 mb-6">
                    <span className="font-heading text-7xl text-accent leading-none">
                      {activeData.num}
                    </span>
                    <div>
                      <div className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                        {activeData.name}
                      </div>
                      <h3 className="font-heading text-3xl md:text-4xl leading-tight">
                        {activeData.name === "Discover" && "Listening, before we sketch anything."}
                        {activeData.name === "Define" && "Choosing what not to build."}
                        {activeData.name === "Design" && "Making it tangible, then making it better."}
                        {activeData.name === "Develop" && "Building it so it stays built."}
                        {activeData.name === "Deliver" && "Launch is the start of learning."}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[16px] leading-relaxed text-muted-foreground max-w-2xl mb-6">
                    {activeData.desc}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 max-w-2xl text-[14px]">
                    {activeData.list.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-[11px] text-muted-foreground pt-1">
                          0{i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-2">
                    {activeData.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="border border-border bg-card/40 px-3 py-1 rounded-full text-[12px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Meta Card */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-card border border-border p-7 lg:p-8 relative overflow-hidden shadow-sm">
              {/* Corner Accents */}
              <div 
                className="absolute top-3 left-3 w-4 h-4 opacity-50"
                style={{
                  backgroundImage: "linear-gradient(var(--border),var(--border)), linear-gradient(var(--border),var(--border))",
                  backgroundSize: "1px 14px, 14px 1px",
                  backgroundPosition: "0 0, 0 0",
                  backgroundRepeat: "no-repeat"
                }}
              />
              <div 
                className="absolute top-3 right-3 w-4 h-4 opacity-50"
                style={{
                  backgroundImage: "linear-gradient(var(--border),var(--border)), linear-gradient(var(--border),var(--border))",
                  backgroundSize: "1px 14px, 14px 1px",
                  backgroundPosition: "right top, right top",
                  backgroundRepeat: "no-repeat"
                }}
              />

              <div className="flex items-center justify-between mb-6">
                <div className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
                  PHASE DETAIL
                </div>
                <div className="font-mono text-[11px] tracking-[0.18em] text-accent">
                  {activeData.tag}
                </div>
              </div>

              <div className="flex items-end justify-between mb-2">
                <div>
                  <div className="font-heading text-5xl leading-none">{activeData.num}</div>
                  <div className="font-heading text-2xl mt-2">{activeData.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[11px] text-muted-foreground">DURATION</div>
                  <div className="font-heading text-2xl">{activeData.dur}</div>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-7">
                <div className="flex justify-between text-[11px] font-mono text-muted-foreground mb-2">
                  <span>ENGAGEMENT PROGRESS</span>
                  <span>{activeData.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-border/50">
                  <div 
                    className="h-full rounded-full bg-accent transition-all duration-700 ease-in-out" 
                    style={{ width: `${activeData.pct}%` }}
                  />
                </div>
              </div>

              {/* Meta Grid */}
              <div className="mt-7 grid grid-cols-2 gap-px bg-border/50 border border-border/50 rounded-lg overflow-hidden">
                <div className="bg-card p-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground mb-1">LEAD</div>
                  <div className="text-[14px] font-medium">{activeData.lead}</div>
                </div>
                <div className="bg-card p-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground mb-1">TEAM</div>
                  <div className="text-[14px] font-medium">{activeData.team}</div>
                </div>
                <div className="bg-card p-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground mb-1">CHECKPOINT</div>
                  <div className="text-[14px] font-medium">{activeData.check}</div>
                </div>
                <div className="bg-card p-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground mb-1">RISK</div>
                  <div className="text-[14px] font-medium">{activeData.risk}</div>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="mt-7 pl-4 border-l-2 border-accent">
                <p className="font-heading italic text-[17px] leading-snug text-muted-foreground">
                  {activeData.quote}
                </p>
                <footer className="mt-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                  — STUDIO PRINCIPLE №{parseInt(activeData.num)}
                </footer>
              </blockquote>

              <button 
                onClick={nextPhase}
                className="mt-8 w-full group inline-flex items-center justify-between px-5 py-3.5 rounded-full bg-foreground text-background hover:bg-accent hover:text-white transition-colors"
              >
                <span className="font-medium text-[14px]">Next phase</span>
                <span className="inline-flex items-center gap-2 text-[13px] font-mono">
                  <span>{activeData.next}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="border-y border-border py-5 overflow-hidden bg-muted/60 relative flex items-center">
        <motion.div 
          className="flex gap-12 whitespace-nowrap font-heading text-2xl md:text-3xl text-muted-foreground/50 w-max"
          animate={{ x: [0, -1035] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 38,
            ease: "linear",
          }}
        >
          {/* Double content for seamless looping */}
          <span>Discover</span><span className="text-accent/50">✦</span>
          <span>Define</span><span className="text-accent/50">✦</span>
          <span>Design</span><span className="text-accent/50">✦</span>
          <span>Develop</span><span className="text-accent/50">✦</span>
          <span>Deliver</span><span className="text-accent/50">✦</span>
          <span>Discover</span><span className="text-accent/50">✦</span>
          <span>Define</span><span className="text-accent/50">✦</span>
          <span>Design</span><span className="text-accent/50">✦</span>
          <span>Develop</span><span className="text-accent/50">✦</span>
          <span>Deliver</span><span className="text-accent/50">✦</span>
          <span>Discover</span><span className="text-accent/50">✦</span>
          <span>Define</span><span className="text-accent/50">✦</span>
          <span>Design</span><span className="text-accent/50">✦</span>
          <span>Develop</span><span className="text-accent/50">✦</span>
          <span>Deliver</span><span className="text-accent/50">✦</span>
        </motion.div>
      </div>

    </section>
  );
}
