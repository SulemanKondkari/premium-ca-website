"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-background">
      <style>{`
        .grain {
          position: relative;
        }
        .grain::before {
          content: "";
          position: absolute; inset: 0;
          background-image: radial-gradient(var(--foreground) 1px, transparent 1px);
          background-size: 3px 3px;
          opacity: 0.04;
          pointer-events: none;
          mix-blend-mode: multiply;
        }
        .dark .grain::before {
          opacity: 0.15;
          mix-blend-mode: screen;
        }
        .chip {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.35rem 0.75rem;
          background: var(--muted);
          border: 1px solid var(--border);
          border-radius: 999px;
          font-size: 0.75rem;
          letter-spacing: 0.02em;
          color: var(--foreground);
        }
        .dot-pulse {
          width: 8px; height: 8px;
          background: var(--success);
          border-radius: 999px;
          box-shadow: 0 0 0 0 rgba(0, 200, 150, 0.7);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(0, 200, 150, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(0, 200, 150, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 200, 150, 0); }
        }
        .info-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 1.5rem;
          transition: all .3s ease;
        }
        .info-card:hover {
          border-color: var(--foreground);
          transform: translateY(-2px);
        }
        .form-input {
          width: 100%;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 0.85rem 1rem;
          color: var(--foreground);
          transition: all .2s ease;
          font-size: 0.95rem;
        }
        .form-input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
        }
        .form-label {
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--foreground);
          margin-bottom: 0.4rem;
          display: block;
          letter-spacing: 0.01em;
        }
        .btn-submit {
          background: var(--foreground);
          color: var(--background);
          transition: all .25s ease;
        }
        .btn-submit:hover:not(:disabled) {
          background: var(--primary);
          transform: translateY(-1px);
          box-shadow: 0 10px 30px -10px rgba(37, 99, 235, 0.55);
        }
        .marquee {
          display: flex;
          gap: 3rem;
          animation: scroll 40s linear infinite;
        }
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      <div className="grain w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="flex items-center gap-3 mb-8">
            <span className="chip">
              <span className="dot-pulse"></span>
              Currently onboarding Q3 2026
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Col - Content */}
            <div className="lg:col-span-7">
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight font-bold">
                Let&apos;s build a <span className="italic font-light text-primary">secure, compliant</span> financial future.
              </h1>
              <p className="mt-6 text-lg max-w-xl text-muted-foreground">
                We&apos;re a premier advisory firm based in Mumbai, helping ambitious brands scale from Series A to IPO. Tell us about your financial goals — we reply within one business day.
              </p>
              
              <div className="mt-10 grid sm:grid-cols-2 gap-4">
                <div className="info-card">
                  <div className="text-xs uppercase tracking-wider mb-2 text-muted-foreground">Office</div>
                  <div className="font-medium text-foreground">One World Center, Lvl 42</div>
                  <div className="text-muted-foreground">Mumbai 400013, India</div>
                </div>
                <div className="info-card">
                  <div className="text-xs uppercase tracking-wider mb-2 text-muted-foreground">Direct line</div>
                  <div className="font-medium text-foreground">+91 98765 43210</div>
                  <div className="text-muted-foreground">hello@premiumca.com</div>
                </div>
                <div className="info-card">
                  <div className="text-xs uppercase tracking-wider mb-2 text-muted-foreground">Hours</div>
                  <div className="font-medium text-foreground">Mon — Fri, 9am — 6pm IST</div>
                  <div className="text-muted-foreground">Weekends by appointment</div>
                </div>
                <div className="info-card">
                  <div className="text-xs uppercase tracking-wider mb-2 text-muted-foreground">Response time</div>
                  <div className="font-medium text-foreground">Under 24 hours</div>
                  <div className="text-muted-foreground">Usually within the hour</div>
                </div>
              </div>
            </div>

            {/* Right Col - Form */}
            <div className="lg:col-span-5">
              <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg text-foreground">Start an engagement</h3>
                  <span className="text-xs px-2 py-1 rounded bg-muted text-foreground">~ 2 min</span>
                </div>
                
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">First name</label>
                      <input className="form-input" placeholder="Alex" required />
                    </div>
                    <div>
                      <label className="form-label">Last name</label>
                      <input className="form-input" placeholder="Rivera" required />
                    </div>
                  </div>
                  
                  <div>
                    <label className="form-label">Work email</label>
                    <input type="email" className="form-input" placeholder="alex@company.com" required />
                  </div>
                  
                  <div>
                    <label className="form-label">Company</label>
                    <input className="form-input" placeholder="Your company" />
                  </div>
                  
                  <div>
                    <label className="form-label">Primary requirement</label>
                    <select className="form-input" required defaultValue="">
                      <option value="" disabled>Select a service</option>
                      <option>Audit & Assurance</option>
                      <option>Tax Optimization</option>
                      <option>Virtual CFO Retainer</option>
                      <option>Company Registration & Compliance</option>
                      <option>Something else</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="form-label">Annual Revenue Range</label>
                    <div className="grid grid-cols-4 gap-2">
                      <label className="cursor-pointer">
                        <input type="radio" name="revenue" className="peer sr-only" />
                        <div className="text-center text-xs py-2 px-1 rounded border border-border transition-all peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background text-foreground">
                          &lt;$1M
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input type="radio" name="revenue" className="peer sr-only" />
                        <div className="text-center text-xs py-2 px-1 rounded border border-border transition-all peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background text-foreground">
                          $1M-$5M
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input type="radio" name="revenue" className="peer sr-only" defaultChecked />
                        <div className="text-center text-xs py-2 px-1 rounded border border-border transition-all peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background text-foreground">
                          $5M-$20M
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input type="radio" name="revenue" className="peer sr-only" />
                        <div className="text-center text-xs py-2 px-1 rounded border border-border transition-all peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background text-foreground">
                          $20M+
                        </div>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="form-label">Tell us about your challenges</label>
                    <textarea className="form-input" rows={4} placeholder="Growth goals, current bottlenecks, timelines…"></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={submitted}
                    className={cn("btn-submit w-full py-3.5 rounded-md font-medium", submitted && "bg-primary text-white")}
                  >
                    {submitted ? "Sent ✓" : "Send inquiry →"}
                  </button>
                  
                  <p className="text-xs text-center text-muted-foreground">
                    By submitting you agree to our privacy policy. We never share your data.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Logo marquee */}
        <div className="border-y border-border bg-muted/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 overflow-hidden">
            <div className="text-xs uppercase tracking-widest mb-4 text-center text-muted-foreground">
              Trusted by fastest growing brands
            </div>
            <div className="marquee whitespace-nowrap">
              <div className="flex gap-16 items-center">
                <span className="font-heading text-2xl italic text-foreground">Patagonia</span>
                <span className="font-bold tracking-tight text-xl text-foreground">RIVIAN</span>
                <span className="font-heading text-2xl text-foreground">Allbirds</span>
                <span className="font-light tracking-widest text-xl text-foreground">EVERLANE</span>
                <span className="font-heading italic text-2xl text-foreground">Glossier</span>
                <span className="font-bold text-xl text-foreground">FIGMA</span>
                <span className="font-heading text-2xl text-foreground">Away</span>
                <span className="font-light tracking-widest text-xl text-foreground">RITUAL</span>
              </div>
              <div className="flex gap-16 items-center" aria-hidden="true">
                <span className="font-heading text-2xl italic text-foreground">Patagonia</span>
                <span className="font-bold tracking-tight text-xl text-foreground">RIVIAN</span>
                <span className="font-heading text-2xl text-foreground">Allbirds</span>
                <span className="font-light tracking-widest text-xl text-foreground">EVERLANE</span>
                <span className="font-heading italic text-2xl text-foreground">Glossier</span>
                <span className="font-bold text-xl text-foreground">FIGMA</span>
                <span className="font-heading text-2xl text-foreground">Away</span>
                <span className="font-light tracking-widest text-xl text-foreground">RITUAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
