"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md flex items-center justify-center bg-background">
                <span className="font-heading font-bold text-lg text-foreground">C</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-background">
                Premium CA<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-sm max-w-sm text-background/60">
              A premier chartered accountancy and advisory firm crafting robust financial strategies for India&apos;s most ambitious brands since 2012.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-widest mb-4 text-background/40">Firm</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="#work" className="hover:text-primary transition-colors">Client Work</Link></li>
              <li><Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="#insights" className="hover:text-primary transition-colors">Insights</Link></li>
              <li><Link href="#careers" className="hover:text-primary transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-widest mb-4 text-background/40">Services</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="#audit" className="hover:text-primary transition-colors">Audit & Assurance</Link></li>
              <li><Link href="#tax" className="hover:text-primary transition-colors">Tax Optimization</Link></li>
              <li><Link href="#cfo" className="hover:text-primary transition-colors">Virtual CFO</Link></li>
              <li><Link href="#compliance" className="hover:text-primary transition-colors">Compliance</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-widest mb-4 text-background/40">Newsletter</div>
            <p className="text-sm mb-3 text-background/60">Monthly dispatches on tax law updates, financial strategies, and compliance.</p>
            <form 
              className="flex gap-2" 
              onSubmit={(e) => {
                e.preventDefault(); 
                const btn = e.currentTarget.querySelector('button');
                if (btn) btn.innerText = 'Subscribed ✓';
              }}
            >
              <input 
                type="email" 
                placeholder="you@company.com" 
                className="flex-1 px-3 py-2 rounded-md text-sm bg-background/5 border border-background/10 text-background placeholder:text-background/40 focus:outline-none focus:border-primary" 
                required 
              />
              <button className="px-4 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs border-t border-background/10 text-background/50">
          <div>© {currentYear} Premium CA, LLP. · Based in Mumbai.</div>
          <div className="flex flex-wrap gap-5">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">LinkedIn</Link>
            <Link href="#" className="hover:text-primary">Twitter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
