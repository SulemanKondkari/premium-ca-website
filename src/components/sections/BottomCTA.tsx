"use client";

import React from "react";

export default function BottomCTA() {
  return (
    <section className="py-24 lg:py-32 bg-background text-foreground">
      <style>{`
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
      `}</style>
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02]">
          Ready to unlock scalable <span className="italic font-light text-primary">financial growth?</span>
        </h2>
        <p className="mt-6 text-lg max-w-xl mx-auto text-muted-foreground">
          We take on a limited number of advisory projects each quarter to ensure every client gets our full attention. Let&apos;s see if we&apos;re a fit.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#contact" className="btn-primary px-6 py-3.5 rounded-md font-medium inline-flex items-center justify-center">
            Start a project →
          </a>
          <a href="mailto:hello@premiumca.com" className="btn-ghost px-6 py-3.5 rounded-md font-medium inline-flex items-center justify-center">
            hello@premiumca.com
          </a>
        </div>
      </div>
    </section>
  );
}
