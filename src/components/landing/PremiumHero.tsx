"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSphere } from "./AnimatedSphere";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const words = ["manage", "track", "audit", "scale"];

export function PremiumHero() {
  const [isVisible, setIsVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-white dark:bg-neutral-950">
      {/* Animated sphere background */}
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] lg:w-[700px] lg:h-[700px] opacity-20 filter blur-sm pointer-events-none">
        <AnimatedSphere />
      </div>
      
      {/* Subtle grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground"
            style={{ top: `${12.5 * (i + 1)}%`, left: 0, right: 0 }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-foreground"
            style={{ left: `${8.33 * (i + 1)}%`, top: 0, bottom: 0 }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32 lg:py-40">
        {/* Eyebrow */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-primary">
            <span className="w-8 h-px bg-primary/30" />
            Infrastructure for modern inventory
          </span>
        </motion.div>
        
        {/* Main headline */}
        <div className="mb-12 max-w-4xl">
          <h1 className="text-[clamp(2.5rem,8vw,8rem)] font-display font-black leading-[0.9] tracking-tighter">
            <span className="block opacity-90">The platform</span>
            <span className="block">
              to{" "}
              <span className="relative inline-block text-primary">
                <AnimatePresence mode="wait">
                  <motion.span 
                    key={wordIndex}
                    initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block"
                  >
                    {words[wordIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="absolute -bottom-2 left-0 right-0 h-2 bg-primary/10 rounded-full" />
              </span>
            </span>
          </h1>
        </div>
        
        {/* Description */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl font-medium"
          >
            Optimize your asset lifecycle with a unified management protocol. 
            Real-time tracking, AI-powered insights, and seamless operational flow.
          </motion.p>
          
          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-start gap-4"
          >
            <Link 
              href="/register"
              className="bg-primary hover:bg-primary/90 text-white px-10 h-14 rounded-full flex items-center gap-2 font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-105 active:scale-95 group"
            >
              Get Started
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link 
              href="#features"
              className="px-10 h-14 rounded-full border border-foreground/10 hover:bg-foreground/5 flex items-center font-black uppercase tracking-widest transition-all"
            >
              View System
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Stats marquee */}
      <div className="absolute bottom-12 left-0 right-0 border-y border-foreground/5 py-4 bg-foreground/[0.02] backdrop-blur-sm">
        <div className="flex gap-16 marquee whitespace-nowrap overflow-hidden">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center">
              {[
                { value: "100%", label: "Inventory Visibility", company: "TRUSTED" },
                { value: "98%", label: "Uptime Guaranteed", company: "RELIABLE" },
                { value: "AI", label: "Powered Analytics", company: "SMART" },
                { value: "PostgreSQL", label: "Infrastructure", company: "ROBUST" },
                { value: "Next.js", label: "Performance", company: "SPEED" },
              ].map((stat, idx) => (
                <div key={`${stat.company}-${idx}-${i}`} className="flex items-baseline gap-4 opacity-50 hover:opacity-100 transition-opacity">
                  <span className="text-3xl font-display font-black">{stat.value}</span>
                  <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest flex flex-col">
                    {stat.label}
                    <span className="text-[8px] opacity-50">{stat.company}</span>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
