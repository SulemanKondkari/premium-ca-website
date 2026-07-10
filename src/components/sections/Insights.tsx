"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Insights() {
  const articles = [
    {
      category: "Tax Planning",
      title: "Maximizing Corporate Tax Benefits in FY 24-25: A Strategic Guide.",
      date: "Oct 12, 2024",
      gradient: "from-blue-500/20 to-indigo-500/20"
    },
    {
      category: "Compliance",
      title: "Navigating the Complexities of the New GST Audit Guidelines.",
      date: "Sep 28, 2024",
      gradient: "from-emerald-500/20 to-teal-500/20"
    },
    {
      category: "Advisory",
      title: "Why Startups Need a Virtual CFO Before Their Series A Round.",
      date: "Sep 15, 2024",
      gradient: "from-purple-500/20 to-pink-500/20"
    }
  ];

  return (
    <section className="py-24 bg-background" id="insights">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4"
            >
              Latest Insights
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              Thought leadership and regulatory updates to keep your business ahead of the curve.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="#insights" className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent/80 transition-colors">
              View All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href="#" className="block h-full group">
                <div className={`h-full p-8 rounded-3xl bg-gradient-to-br ${article.gradient} border border-border bg-card/40 backdrop-blur-sm flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden`}>
                  
                  <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-4 group-hover:translate-x-0">
                    <ArrowRight className="w-6 h-6 text-foreground" />
                  </div>

                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-background/80 text-xs font-semibold text-foreground mb-6 backdrop-blur-md">
                      {article.category}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-foreground leading-snug mb-4 group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>
                  </div>
                  
                  <p className="text-sm font-medium text-muted-foreground mt-8">
                    {article.date}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
