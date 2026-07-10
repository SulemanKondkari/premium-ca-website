"use client";

import { motion } from "framer-motion";
import { 
  FileText, 
  Receipt, 
  Landmark, 
  Briefcase, 
  Building2 
} from "lucide-react";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";

export default function Services() {
  const features = [
    {
      Icon: FileText,
      name: "Audit & Assurance",
      description: "Rigorous statutory and internal audits delivering transparency, uncovering inefficiencies, and ensuring absolute compliance.",
      href: "#",
      cta: "Learn more",
      background: <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80" alt="Audit" className="absolute -right-20 -top-20 opacity-20 hover:opacity-40 transition-opacity duration-300 object-cover w-full h-full mix-blend-overlay" />,
      className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
    },
    {
      Icon: Receipt,
      name: "GST Services",
      description: "End-to-end GST compliance, from registration and monthly filings to complex assessments.",
      href: "#",
      cta: "Learn more",
      background: <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" alt="GST" className="absolute -right-20 -top-20 opacity-20 hover:opacity-40 transition-opacity duration-300 object-cover w-full h-full mix-blend-overlay" />,
      className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
    },
    {
      Icon: Landmark,
      name: "Income Tax",
      description: "Strategic corporate and individual tax planning, litigation support, and return filings.",
      href: "#",
      cta: "Learn more",
      background: <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80" alt="Income Tax" className="absolute -right-20 -top-20 opacity-20 hover:opacity-40 transition-opacity duration-300 object-cover w-full h-full mix-blend-overlay" />,
      className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
    },
    {
      Icon: Briefcase,
      name: "Business Advisory",
      description: "Actionable financial modeling, valuations, and strategic CFO services to propel your growth.",
      href: "#",
      cta: "Learn more",
      background: <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80" alt="Advisory" className="absolute -right-20 -top-20 opacity-20 hover:opacity-40 transition-opacity duration-300 object-cover w-full h-full mix-blend-overlay" />,
      className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
    },
    {
      Icon: Building2,
      name: "Company Registration",
      description: "Frictionless incorporation for Pvt Ltd, LLP, and NGOs with complete secretarial compliance.",
      href: "#",
      cta: "Learn more",
      background: <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" alt="Registration" className="absolute -right-20 -top-20 opacity-20 hover:opacity-40 transition-opacity duration-300 object-cover w-full h-full mix-blend-overlay" />,
      className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
    },
  ];

  return (
    <section className="py-24 bg-muted/30" id="services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Comprehensive Financial Solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Expertly crafted services designed to streamline your operations, minimize tax liabilities, and accelerate your business growth.
          </motion.p>
        </div>

        <BentoGrid className="lg:grid-rows-3">
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
