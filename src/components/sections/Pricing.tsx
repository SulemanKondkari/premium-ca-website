"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export default function Pricing() {
  const [isOngoing, setIsOngoing] = useState(false);

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-background text-foreground">
      <style>{`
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
        .pricing-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: calc(var(--radius) + 4px);
          transition: all .3s ease;
        }
        .pricing-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -20px rgba(0,0,0,0.1);
        }
        .pricing-featured {
          background: var(--foreground);
          color: var(--background);
          border-color: var(--foreground);
          position: relative;
        }
        .pricing-featured .label-light { color: rgba(255, 255, 255, 0.65); }
        .pricing-featured .btn-primary {
          background: var(--background);
          color: var(--foreground);
        }
        .pricing-featured .btn-primary:hover {
          background: var(--primary);
          color: #fff;
        }
        .btn-primary {
          background: var(--foreground);
          color: var(--background);
          transition: all .25s ease;
        }
        .btn-primary:hover {
          background: var(--primary);
          transform: translateY(-1px);
          box-shadow: 0 10px 30px -10px rgba(37, 99, 235, 0.55);
        }
        .btn-ghost {
          background: transparent;
          color: var(--foreground);
          border: 1px solid var(--border);
          transition: all .25s ease;
        }
        .btn-ghost:hover {
          background: var(--muted);
          border-color: var(--foreground);
        }
        .toggle-track {
          width: 56px; height: 30px;
          background: var(--muted);
          border: 1px solid var(--border);
          border-radius: 999px;
          position: relative;
          cursor: pointer;
          transition: all .3s ease;
        }
        .toggle-track::after {
          content: "";
          position: absolute;
          top: 3px; left: 3px;
          width: 22px; height: 22px;
          background: #fff;
          border-radius: 999px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.15);
          transition: all .3s ease;
        }
        .toggle-track.on {
          background: var(--foreground);
          border-color: var(--foreground);
        }
        .toggle-track.on::after {
          left: 29px;
          background: var(--primary);
        }
        .divider-line {
          height: 1px;
          background: linear-gradient(to right, transparent, var(--border), transparent);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <span className="chip mb-5">Pricing</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] font-bold">
            Transparent pricing for <span className="italic font-light text-primary">serious</span> engagements.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Every engagement begins with a fixed-scope proposal. No hourly surprises, no hidden fees. Choose the engagement that matches your ambition.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center gap-4 mb-12">
          <span className={cn("text-sm font-medium transition-colors", !isOngoing ? "text-foreground" : "text-muted-foreground")}>
            One-time setup
          </span>
          <div 
            className={cn("toggle-track", isOngoing && "on")} 
            onClick={() => setIsOngoing(!isOngoing)}
            role="switch"
            aria-checked={isOngoing}
          />
          <span className={cn("text-sm transition-colors", isOngoing ? "text-foreground" : "text-muted-foreground")}>
            Ongoing retainer <span className="chip ml-2">Save 20%</span>
          </span>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Start */}
          <div className="pricing-card p-8 flex flex-col">
            <div className="mb-6">
              <div className="text-sm font-medium mb-1">Startup Compliance</div>
              <div className="text-xs text-muted-foreground">For early-stage brands ready to build a strong foundation.</div>
            </div>
            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-5xl font-medium">
                  {isOngoing ? "$800" : "$3,500"}
                </span>
                <span className="text-sm text-muted-foreground">
                  {isOngoing ? "/mo" : ""}
                </span>
              </div>
              <div className="text-xs mt-1 text-muted-foreground">
                {isOngoing ? "Month-to-month · Pause anytime" : "Fixed scope · 2 week delivery"}
              </div>
            </div>
            <a href="#contact" className="btn-ghost inline-flex items-center justify-center w-full py-3 rounded-md text-sm font-medium mb-8">
              Choose Startup
            </a>
            <div className="divider-line mb-6"></div>
            <ul className="space-y-3 text-sm flex-1">
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Annual ROC Filings</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Basic Tax Planning</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Bookkeeping (up to 100 txns)</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> GST / VAT Returns</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Email Support</li>
            </ul>
          </div>

          {/* Featured */}
          <div className="pricing-card pricing-featured p-8 flex flex-col">
            <div className="absolute -top-3 left-8">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary text-primary-foreground">
                Most popular
              </span>
            </div>
            <div className="mb-6">
              <div className="text-sm font-medium mb-1">Growth Retainer</div>
              <div className="text-xs label-light">For established brands investing in scalable operations.</div>
            </div>
            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-5xl font-medium">
                  {isOngoing ? "$2,400" : "$12,000"}
                </span>
                <span className="text-sm label-light">
                  {isOngoing ? "/mo" : ""}
                </span>
              </div>
              <div className="text-xs mt-1 label-light">
                {isOngoing ? "Dedicated fractional CFO team" : "Fixed scope · Comprehensive audit"}
              </div>
            </div>
            <a href="#contact" className="btn-primary inline-flex items-center justify-center w-full py-3 rounded-md text-sm font-medium mb-8">
              Choose Growth
            </a>
            <div className="divider-line mb-6" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent)' }}></div>
            <ul className="space-y-3 text-sm flex-1">
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Everything in Startup</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Advanced Tax Optimization</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Virtual CFO Dashboard</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Payroll & HR Compliance</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Transfer Pricing Advisory</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Dedicated Account Manager</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Monthly Strategy Calls</li>
            </ul>
          </div>

          {/* Enterprise */}
          <div className="pricing-card p-8 flex flex-col">
            <div className="mb-6">
              <div className="text-sm font-medium mb-1">Enterprise Advisory</div>
              <div className="text-xs text-muted-foreground">For category-defining companies going global.</div>
            </div>
            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-5xl font-medium">
                  Custom
                </span>
              </div>
              <div className="text-xs mt-1 text-muted-foreground">
                Scoped per engagement
              </div>
            </div>
            <a href="#contact" className="btn-ghost inline-flex items-center justify-center w-full py-3 rounded-md text-sm font-medium mb-8">
              Book a discovery call
            </a>
            <div className="divider-line mb-6"></div>
            <ul className="space-y-3 text-sm flex-1">
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Everything in Growth</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Cross-border Taxation</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Mergers & Acquisitions Advisory</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Forensic Auditing</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> IPO Readiness Preparation</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-primary shrink-0" /> Full Board Representation</li>
            </ul>
          </div>
        </div>

        {/* Add-ons */}
        <div className="mt-16 bg-card border border-border rounded-[var(--radius)] p-8 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-medium mb-2 text-foreground">À la carte add-ons</h3>
              <p className="text-sm text-muted-foreground">Pair any package with specialized services.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="p-4 rounded-md bg-muted">
                <div className="font-medium text-foreground">Entity Registration</div>
                <div className="text-muted-foreground mt-1">from $1,200</div>
              </div>
              <div className="p-4 rounded-md bg-muted">
                <div className="font-medium text-foreground">Trademark Filing</div>
                <div className="text-muted-foreground mt-1">from $800</div>
              </div>
              <div className="p-4 rounded-md bg-muted">
                <div className="font-medium text-foreground">Valuation Report</div>
                <div className="text-muted-foreground mt-1">from $2,500</div>
              </div>
              <div className="p-4 rounded-md bg-muted">
                <div className="font-medium text-foreground">Due Diligence</div>
                <div className="text-muted-foreground mt-1">from $4,800</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
