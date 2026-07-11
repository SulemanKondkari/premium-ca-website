"use client";

import React, { useState, useRef, useEffect, FormEvent } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { 
  MessageSquare, X, SquarePen, History, Settings, 
  Paperclip, Mic, Send, Copy, ThumbsUp, ThumbsDown, CornerDownRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const QA = [
  { q: "What's the GST filing due date this month?",
    a: "For monthly filers, <b>GSTR-3B</b> is due on the <b>20th of the following month</b>. For QRMP taxpayers, it's the <b>22nd or 24th</b> depending on your state. GSTR-1 is due on the <b>11th</b>. Late fee is ₹50/day (₹20 for nil returns).",
    tag: "GST" },
  { q: "How do I claim HRA exemption?",
    a: "HRA exemption is the <b>lowest</b> of: (1) actual HRA received, (2) 50% of basic salary (40% for non-metros), or (3) rent paid minus 10% of salary. You'll need <b>rent receipts, rent agreement</b>, and your landlord's PAN if rent exceeds ₹1 lakh/year.",
    tag: "Income Tax" },
  { q: "What is the TDS rate on professional fees?",
    a: "Under <b>Section 194J</b>, TDS on professional fees (legal, medical, engineering, consultancy, etc.) is <b>10%</b>. For directors' fees and certain technical services, it's <b>2%</b>. Threshold: ₹30,000 per year per payee.",
    tag: "TDS" },
  { q: "Which ITR form for salaried with capital gains?",
    a: "You'll need <b>ITR-2</b>. ITR-1 (Sahaj) doesn't permit capital gains. ITR-2 covers salary, house property, capital gains (STCG/LTCG from stocks, mutual funds, property), and other income — but not business income.",
    tag: "Filing" },
  { q: "What's the Section 80C deduction limit?",
    a: "The limit is <b>₹1.5 lakh per year</b>. Eligible: EPF, PPF, ELSS mutual funds, life insurance premiums, tuition fees (2 children), NSC, 5-year FD, home loan principal repayment, and Sukanya Samriddhi. Available only in the <b>old tax regime</b>.",
    tag: "Deductions" },
  { q: "What are the presumptive taxation limits?",
    a: "<b>Section 44AD</b> (businesses): turnover up to <b>₹3 crore</b> (₹2 crore base + 5% uplift if ≥95% receipts are digital). Declare 6% (digital) or 8% of turnover as profit. <b>Section 44ADA</b> (professionals): gross receipts up to <b>₹75 lakh</b>, declare 50% as income.",
    tag: "Business" },
  { q: "Who is eligible for the GST composition scheme?",
    a: "Taxpayers with aggregate turnover up to <b>₹1.5 crore</b> (₹75 lakh for special category states). For services (other than restaurants), the limit is <b>₹50 lakh</b>. You pay a flat rate (1%–6%) but <b>cannot claim ITC</b> or make interstate supplies.",
    tag: "GST" },
  { q: "What's the due date for tax audit?",
    a: "Tax audit reports under Section 44AB must be uploaded by <b>30th September</b> of the assessment year. The assessee must approve and file the return by <b>31st October</b>. Businesses with international transactions (transfer pricing) get until <b>30th November</b>.",
    tag: "Audit" },
  { q: "Should I pick the new or old tax regime?",
    a: "The <b>new regime</b> (default from FY 2023-24) has lower slab rates but <b>no deductions</b> except standard deduction of ₹75,000 and NPS employer contribution. The old regime allows 80C, HRA, 80D, home loan interest, etc. Rule of thumb: if your deductions exceed ~₹3.75 lakh, the old regime usually wins.",
    tag: "Planning" },
  { q: "What are the tax rates on crypto?",
    a: "Gains from crypto/VDA are taxed at a flat <b>30%</b> under Section 115BBH — no indexation, no slab benefit. Losses <b>cannot be set off</b> against any other income. A <b>1% TDS</b> applies on every transfer above ₹10,000 (₹50,000 for specified cases).",
    tag: "Crypto" },
  { q: "TDS on property sale by NRI?",
    a: "Buyers must deduct TDS under <b>Section 195</b>. Rates: <b>12.5%</b> LTCG (held &gt;24 months) or <b>30%</b> STCG, plus applicable surcharge &amp; cess. The NRI seller can apply for a <b>lower TDS certificate</b> under Section 197 if actual tax liability is lower.",
    tag: "NRI" },
  { q: "What's the difference between Form 16 and Form 16A?",
    a: "<b>Form 16</b> is issued by employers to salaried employees for TDS on salary — available by <b>15th June</b>. <b>Form 16A</b> is for TDS on non-salary payments (interest, rent, professional fees, etc.) and is issued quarterly by the deductor within 15 days of the filing due date.",
    tag: "TDS" }
];

const followUpQs = [
  { q: "Composition scheme eligibility", index: 6 },
  { q: "Tax audit due date", index: 7 },
  { q: "New vs old tax regime", index: 8 },
  { q: "Crypto tax rates", index: 9 },
  { q: "NRI TDS on property sale", index: 10 },
  { q: "Form 16 vs Form 16A", index: 11 },
];

type Message = {
  id: string;
  sender: "user" | "bot";
  content: string;
  tag?: string;
  time: string;
  isTyping?: boolean;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const nowTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const addMessage = (sender: "user" | "bot", content: string, tag?: string, isTyping = false) => {
    const newMsg: Message = {
      id: Math.random().toString(36).slice(2, 8),
      sender,
      content,
      tag,
      time: nowTime(),
      isTyping
    };
    setMessages(prev => [...prev, newMsg]);
    return newMsg.id;
  };

  const removeMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const handleAsk = (q: string, a: string, tag: string) => {
    setShowSuggestions(false);
    addMessage("user", q);
    
    const typingId = addMessage("bot", "", undefined, true);
    
    setTimeout(() => {
      removeMessage(typingId);
      addMessage("bot", a, tag);
    }, 750);
  };

  const handleAskByIndex = (i: number) => {
    const item = QA[i];
    if (item) handleAsk(item.q, item.a, item.tag);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const text = input.trim();
    setInput("");
    
    const canned = "Thanks for your question. This looks like a scenario-specific query — I'd recommend scheduling a 15-minute call with your CA to review the details. In the meantime, I can share general guidance on related topics. Try one of the popular questions below.";
    handleAsk(text, canned, "General");
  };

  const copyToClipboard = (text: string) => {
    // strip html tags for copying
    const temp = document.createElement("div");
    temp.innerHTML = text;
    const cleanText = temp.textContent || temp.innerText || "";
    navigator.clipboard.writeText(cleanText).catch(() => {});
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-4 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="origin-bottom-right"
            >
              <Card className="w-[calc(100vw-2rem)] sm:w-[400px] h-[600px] max-h-[calc(100vh-6rem)] flex flex-col overflow-hidden shadow-2xl border-border bg-background">
                {/* Header */}
                <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/50 backdrop-blur-sm z-10 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-primary-foreground bg-primary">
                        CA
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-background animate-pulse"></span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="font-semibold text-sm leading-tight">CA Quick Assist</h1>
                        <span className="text-[10px] text-muted-foreground">· Arjun Mehta, FCA</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">Instant answers to tax & compliance</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" title="New chat" onClick={() => { setMessages([]); setShowSuggestions(true); }}>
                      <SquarePen className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:inline-flex" title="History">
                      <History className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:inline-flex" title="Settings">
                      <Settings className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground sm:hidden" onClick={() => setIsOpen(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </header>

                {/* Chat body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
                  {/* Welcome */}
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold text-primary-foreground bg-primary shrink-0">CA</div>
                    <div className="flex-1">
                      <div className="bg-muted text-foreground border border-border rounded-lg rounded-tl-sm px-3.5 py-2.5 text-sm leading-relaxed max-w-[90%]">
                        <p className="font-medium mb-1">Hi, I'm your CA assistant 👋</p>
                        <p className="text-muted-foreground text-xs">Ask me anything about income tax, GST, TDS or compliance. Pick a question below for an instant answer, or type your own.</p>
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1.5 ml-1">Just now</div>
                    </div>
                  </div>

                  {/* Messages */}
                  {messages.map((m) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={m.id} 
                      className={cn("flex items-start gap-3", m.sender === "user" ? "justify-end" : "")}
                    >
                      {m.sender === "bot" && (
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold text-primary-foreground bg-primary shrink-0">CA</div>
                      )}
                      
                      <div className={cn("flex-1", m.sender === "user" ? "flex justify-end" : "")}>
                        {m.sender === "bot" && !m.isTyping && m.tag && (
                          <div className="flex items-center gap-2 mb-1.5 ml-1">
                            <span className="bg-accent/10 text-accent rounded-sm text-[10px] font-medium px-1.5 py-0.5">{m.tag}</span>
                            <span className="text-[10px] text-muted-foreground">Instant answer · verified</span>
                          </div>
                        )}
                        
                        {m.isTyping ? (
                          <div className="bg-muted border border-border rounded-lg rounded-tl-sm px-4 py-3 flex gap-1 w-fit">
                            <motion.span animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1.5 h-1.5 bg-primary rounded-full block" />
                            <motion.span animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.15 }} className="w-1.5 h-1.5 bg-primary rounded-full block" />
                            <motion.span animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.3 }} className="w-1.5 h-1.5 bg-primary rounded-full block" />
                          </div>
                        ) : (
                          <div 
                            className={cn(
                              "px-3.5 py-2.5 text-sm leading-relaxed max-w-[90%]",
                              m.sender === "user" 
                                ? "bg-primary text-primary-foreground rounded-lg rounded-tr-sm" 
                                : "bg-muted text-foreground border border-border rounded-lg rounded-tl-sm"
                            )}
                            dangerouslySetInnerHTML={m.sender === "bot" ? { __html: m.content } : undefined}
                          >
                            {m.sender === "user" ? m.content : null}
                          </div>
                        )}

                        {m.sender === "bot" && !m.isTyping && (
                          <div className="flex items-center gap-2 mt-1.5 ml-1">
                            <span className="text-[10px] text-muted-foreground">{m.time}</span>
                            <button onClick={() => copyToClipboard(m.content)} className="p-1 text-muted-foreground hover:text-foreground transition-colors rounded" title="Copy">
                              <Copy className="w-3 h-3" />
                            </button>
                            <button className="p-1 text-muted-foreground hover:text-primary transition-colors rounded" title="Helpful">
                              <ThumbsUp className="w-3 h-3" />
                            </button>
                            <button className="p-1 text-muted-foreground hover:text-destructive transition-colors rounded" title="Not helpful">
                              <ThumbsDown className="w-3 h-3" />
                            </button>
                            <button 
                              className="ml-auto text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                              onClick={() => {
                                const inputEl = document.getElementById("chat-input");
                                if (inputEl) inputEl.focus();
                              }}
                            >
                              <CornerDownRight className="w-3 h-3" />
                              <span>Ask follow-up</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {m.sender === "user" && (
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold text-secondary-foreground bg-secondary shrink-0">You</div>
                      )}
                    </motion.div>
                  ))}

                  {/* Suggestions Grid */}
                  {showSuggestions && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-3 ml-10">Suggested questions</div>
                      <div className="grid grid-cols-1 gap-2 ml-10">
                        {QA.slice(0, 4).map((item, i) => (
                          <button 
                            key={i} 
                            onClick={() => handleAskByIndex(i)}
                            className="text-left px-3.5 py-3 text-sm flex items-start gap-2.5 border border-border rounded-lg bg-background hover:bg-muted/50 hover:border-primary transition-all hover:-translate-y-[1px]"
                          >
                            <span className="text-base leading-none mt-0.5">
                              {i === 0 ? "📅" : i === 1 ? "🏠" : i === 2 ? "💼" : "📝"}
                            </span>
                            <span className="flex-1">
                              <span className="block font-medium">{item.q.split('?')[0]}</span>
                              <span className="block text-xs text-muted-foreground mt-0.5 line-clamp-1">{item.tag} queries</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Follow-up chips */}
                {!showSuggestions && (
                  <div className="px-4 pt-3 pb-2 border-t border-border bg-muted/30 shrink-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Popular</span>
                      <span className="w-1 h-1 rounded-full bg-border"></span>
                      <span className="text-[10px] text-muted-foreground">Tap to ask</span>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                      {followUpQs.map((item, idx) => (
                        <button 
                          key={idx}
                          onClick={() => handleAskByIndex(item.index)}
                          className="whitespace-nowrap text-xs px-3 py-1.5 border border-border rounded-md bg-background text-foreground hover:bg-muted/50 transition-colors"
                        >
                          {item.q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Area */}
                <div className="p-4 border-t border-border bg-background shrink-0">
                  <form onSubmit={handleSubmit} className="flex items-end gap-2">
                    <div className="flex-1 flex items-end gap-2 border border-border rounded-[1.25rem] px-3 py-2 bg-background focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                      <button type="button" className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors shrink-0">
                        <Paperclip className="w-4 h-4" />
                      </button>
                      <textarea
                        id="chat-input"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                          }
                        }}
                        placeholder="Ask a tax or compliance question…"
                        className="flex-1 resize-none bg-transparent outline-none text-sm leading-tight py-1.5 max-h-[120px] min-h-[24px]"
                        rows={input.split('\n').length > 1 ? Math.min(input.split('\n').length, 4) : 1}
                      />
                      <button type="button" className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors shrink-0">
                        <Mic className="w-4 h-4" />
                      </button>
                    </div>
                    <Button 
                      type="submit" 
                      disabled={!input.trim()} 
                      className="rounded-[1.25rem] h-[42px] px-4 shrink-0 shadow-none transition-transform active:scale-95"
                    >
                      <span className="hidden sm:inline-block mr-1.5">Send</span>
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                  <div className="flex items-center justify-between mt-2 px-1">
                    <p className="text-[10px] text-muted-foreground">Answers are guidance only.</p>
                    <p className="text-[10px] text-muted-foreground hidden sm:block">
                      <kbd className="px-1 py-0.5 rounded-sm border border-border bg-muted">↵</kbd> send · <kbd className="px-1 py-0.5 rounded-sm border border-border bg-muted">⇧↵</kbd> new line
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAB Button */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Button 
                onClick={() => setIsOpen(true)}
                className="w-14 h-14 rounded-full shadow-xl bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all flex items-center justify-center relative"
              >
                <MessageSquare className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-3 h-3 bg-destructive rounded-full border-2 border-background"></span>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
