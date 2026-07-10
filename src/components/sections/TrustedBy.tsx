"use client";

import { motion } from "framer-motion";

export default function TrustedBy() {
  const companies = [
    "ACME Corp", "GlobalTech", "Nexus Industries", "Vertex Solutions",
    "Pinnacle Group", "Horizon Ventures", "Stellar Partners", "Quantum Ltd"
  ];

  return (
    <section className="py-12 bg-background border-y border-border overflow-hidden relative">
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10" />
      
      <div className="container mx-auto px-4 max-w-7xl mb-6">
        <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest">
          Trusted by Industry Leaders
        </p>
      </div>

      <div className="flex w-[200%] md:w-[150%] lg:w-[120%]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex items-center justify-around w-full"
        >
          {/* Double the list for seamless looping */}
          {[...companies, ...companies].map((company, index) => (
            <div key={index} className="flex-shrink-0 px-8">
              <span className="text-2xl font-heading font-bold text-muted-foreground/40 whitespace-nowrap select-none">
                {company}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
