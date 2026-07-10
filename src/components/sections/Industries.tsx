"use client";

import { motion } from "framer-motion";
import { 
  Factory, 
  Stethoscope, 
  ShoppingCart, 
  MonitorSmartphone, 
  HardHat, 
  Hotel, 
  PlaneTakeoff, 
  HeartHandshake,
  Briefcase,
  Rocket
} from "lucide-react";

export default function Industries() {
  const industries = [
    { name: "Manufacturing", icon: <Factory className="w-6 h-6" /> },
    { name: "Healthcare", icon: <Stethoscope className="w-6 h-6" /> },
    { name: "Retail", icon: <ShoppingCart className="w-6 h-6" /> },
    { name: "Technology", icon: <MonitorSmartphone className="w-6 h-6" /> },
    { name: "Construction", icon: <HardHat className="w-6 h-6" /> },
    { name: "Hospitality", icon: <Hotel className="w-6 h-6" /> },
    { name: "Export", icon: <PlaneTakeoff className="w-6 h-6" /> },
    { name: "NGOs", icon: <HeartHandshake className="w-6 h-6" /> },
    { name: "Professional Services", icon: <Briefcase className="w-6 h-6" /> },
    { name: "Startups", icon: <Rocket className="w-6 h-6" /> },
  ];

  return (
    <section className="py-24 bg-background" id="industries">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Specialized Industry Expertise
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Deep domain knowledge tailored to the unique financial and regulatory landscapes of your sector.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {industries.map((ind, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group"
            >
              <div className="flex flex-col items-center justify-center p-6 bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md hover:border-accent/30 transition-all duration-300 h-full cursor-default">
                <div className="text-muted-foreground group-hover:text-accent transition-colors duration-300 mb-4">
                  {ind.icon}
                </div>
                <span className="font-heading font-semibold text-foreground text-sm sm:text-base text-center">
                  {ind.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
