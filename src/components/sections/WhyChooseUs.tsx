"use client";

import { motion } from "framer-motion";
import { Target, Lock, Award, Cpu } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Unmatched Accuracy",
      description: "Precision is our foundation. We employ multi-tier review systems to ensure absolute accuracy in every filing and report.",
      icon: <Target className="w-8 h-8 text-accent" />
    },
    {
      title: "Strict Confidentiality",
      description: "Your financial data is secured with enterprise-grade encryption and stringent non-disclosure protocols.",
      icon: <Lock className="w-8 h-8 text-accent" />
    },
    {
      title: "Expert Advisors",
      description: "Led by industry veterans, our team brings deep domain expertise across manufacturing, tech, and retail sectors.",
      icon: <Award className="w-8 h-8 text-accent" />
    },
    {
      title: "Technology Driven",
      description: "We leverage AI-powered analytics and automated workflows to deliver faster, smarter, and more reliable outcomes.",
      icon: <Cpu className="w-8 h-8 text-accent" />
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-1">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6 leading-tight"
            >
              Why modern businesses choose us.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground mb-8"
            >
              We blend traditional financial wisdom with cutting-edge technology to offer a service experience that is reliable, secure, and infinitely scalable.
            </motion.p>
          </div>

          {/* Right Cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full p-8 rounded-[24px] bg-card/60 backdrop-blur-md border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(37,99,235,0.1)] transition-all duration-300">
                  <div className="mb-6 bg-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
