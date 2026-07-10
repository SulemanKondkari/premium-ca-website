"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How long does a typical audit engagement take?",
    answer: "Most Startup Compliance audits wrap up in 2–3 weeks, provided all records are accessible. Growth Retainer clients benefit from continuous auditing, meaning year-end procedures usually only take a few days. We share a detailed timeline during discovery so there are no surprises."
  },
  {
    question: "Do you work with international clients or subsidiaries?",
    answer: "Absolutely. While our headquarters are in Mumbai, about 40% of our clients are cross-border entities with operations in the US, UK, and Singapore. We run async-first workflows and handle transfer pricing and FEMA compliance seamlessly."
  },
  {
    question: "What platforms do you support for bookkeeping?",
    answer: "We specialize in Xero, QuickBooks Online, and Zoho Books, alongside enterprise ERPs like SAP and Oracle for larger clients. We'll integrate seamlessly with your existing stack — never forcing you to migrate unless it's necessary for compliance."
  },
  {
    question: "What exactly does the Virtual CFO retainer include?",
    answer: "Retainers give you a dedicated fractional CFO and accounting team for ongoing strategic iteration — cash flow forecasting, board reporting, tax optimization, and performance analysis. It's the best option for funded startups and scaling SMEs."
  },
  {
    question: "Can I see examples of your previous advisory work?",
    answer: "Yes — our full portfolio of case studies is available on request. We share detailed breakdowns of how we optimized tax structures and streamlined compliance for companies in your sector during our discovery call."
  },
  {
    question: "Do you offer flexible payment terms?",
    answer: "Yes. Standard terms are 50% upfront for one-time setups, and monthly automated billing for retainers. For larger enterprise engagements, we offer milestone-based schedules tailored to your finance team's cash flow cycles."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 lg:py-32 bg-muted border-y border-border">
      <style>{`
        .chip {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.35rem 0.75rem;
          background: var(--background);
          border: 1px solid var(--border);
          border-radius: 999px;
          font-size: 0.75rem;
          letter-spacing: 0.02em;
          color: var(--foreground);
        }
        .faq-btn {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 0;
          text-align: left;
          font-weight: 500;
          font-size: 1.05rem;
          color: var(--foreground);
        }
        .faq-btn .plus {
          width: 28px; height: 28px;
          border-radius: 999px;
          background: var(--background);
          border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          transition: all .3s ease;
          flex-shrink: 0;
          color: var(--foreground);
        }
        .faq-item.open .faq-btn .plus {
          background: var(--foreground);
          color: var(--background);
          transform: rotate(45deg);
        }
        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height .4s ease, padding .4s ease;
          color: var(--muted-foreground);
        }
        .faq-item.open .faq-answer {
          max-height: 400px;
          padding-bottom: 1.5rem;
        }
      `}</style>
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5 lg:col-span-4">
            <span className="chip mb-5">FAQ</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] text-foreground">
              Questions, <span className="italic font-light text-primary">answered.</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              Don&apos;t see your question? Email us directly at{" "}
              <a href="mailto:hello@premiumca.com" className="underline text-primary hover:text-foreground transition-colors">
                hello@premiumca.com
              </a>.
            </p>
          </div>
          
          <div className="md:col-span-7 lg:col-span-8">
            <div className="border-t border-border">
              {faqs.map((faq, idx) => (
                <div key={idx} className={cn("faq-item border-b border-border", openIndex === idx && "open")}>
                  <button className="faq-btn hover:text-primary transition-colors" onClick={() => toggleFaq(idx)}>
                    {faq.question}
                    <span className="plus text-lg leading-none pb-0.5">+</span>
                  </button>
                  <div className="faq-answer text-[0.95rem] leading-relaxed pr-8">
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
