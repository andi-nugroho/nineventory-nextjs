"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Cpu, MessageSquare, Database, BarChart3, Settings, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Operational Velocity",
    description: "High-performance processing of inventory state changes with zero latency.",
    color: "primary"
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Security Protocol",
    description: "Enterprise-grade authorization layers protecting every asset transaction.",
    color: "foreground"
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "AI core Intelligence",
    description: "Predictive analytics and context-aware chatbot for stock optimization.",
    color: "primary"
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Robust Data Tier",
    description: "PostgreSQL backed persistence with strict integrity and audit trails.",
    color: "foreground"
  }
];

export function PremiumFeatures() {
  return (
    <section id="features" className="py-32 relative bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24 items-end">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6 block">Capabilities</span>
            <h2 className="text-5xl lg:text-7xl font-display font-black leading-[0.95] tracking-tighter">
              The <span className="text-primary underline decoration-primary/20 underline-offset-[12px]">Intelligence</span><br/>Infrastructure
            </h2>
          </div>
          <p className="text-lg text-muted-foreground font-medium leading-relaxed max-w-lg">
            A modular approach to asset management. Build workflows that adapt to your operational tempo, from real-time tracking to automated reporting.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border border-foreground/5 bg-foreground/5">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-neutral-950 p-10 border border-foreground/5 group hover:bg-foreground/[0.02] transition-colors relative overflow-hidden"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/20 transition-all group-hover:w-full group-hover:h-full group-hover:border-primary/40 group-hover:opacity-10 pointer-events-none" />
              
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-10 transition-transform group-hover:scale-110",
                feature.color === "primary" ? "bg-primary text-white" : "bg-foreground/5 text-foreground"
              )}>
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-display font-black tracking-tight mb-4">{feature.title}</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-8">
                {feature.description}
              </p>
              
              <Link href="/register" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:gap-4 transition-all">
                Explore Protocol
                <ArrowRight size={12} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Intelligence Highlight Section */}
        <div className="mt-32 relative rounded-[3rem] overflow-hidden border border-foreground/5 shadow-2xl">
           <div className="absolute inset-0 bg-neutral-100 dark:bg-black noise-overlay pointer-events-none" />
           <div className="relative z-10 grid lg:grid-cols-2">
              <div className="p-12 lg:p-20 flex flex-col justify-center">
                 <h3 className="text-4xl lg:text-5xl font-display font-black tracking-tighter mb-8">Predictive Analytics <span className="text-primary">&</span> AI Insights</h3>
                 <p className="text-muted-foreground font-medium leading-relaxed mb-10">
                   Stop reacting to stockouts. Start anticipating needs with our embedded AI engine. It analyzes historical patterns to suggest optimal stock levels.
                 </p>
                 <div className="flex gap-4">
                    <div className="w-1/2 p-6 rounded-2xl bg-white dark:bg-neutral-950 border-sketch">
                       <p className="text-2xl font-black text-primary">94%</p>
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Accuracy Rate</p>
                    </div>
                    <div className="w-1/2 p-6 rounded-2xl bg-white dark:bg-neutral-950 border-sketch">
                       <p className="text-2xl font-black text-primary">60%</p>
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Lead Time Reduction</p>
                    </div>
                 </div>
              </div>
              <div className="bg-primary/5 p-12 lg:p-20 relative min-h-[400px] flex items-center justify-center">
                  {/* Decorative terminal/code look */}
                  <div className="w-full h-full bg-neutral-950 rounded-2xl p-6 font-mono text-xs overflow-hidden border border-white/10 shadow-2xl">
                     <div className="flex gap-2 mb-4 border-b border-white/5 pb-2">
                        <div className="w-2 h-2 rounded-full bg-red-500/50" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                        <div className="w-2 h-2 rounded-full bg-green-500/50" />
                     </div>
                     <p className="text-green-500 mb-2">/usr/bin/intelligence --scan --deep</p>
                     <p className="text-white/60 mb-1">Scanning inventory records...</p>
                     <p className="text-white/60 mb-1">Found 1,248 assets across 12 sectors.</p>
                     <p className="text-orange-400 mb-1">ALERT: Sector-9 supply below threshold (12%)</p>
                     <p className="text-primary mb-1">PROPOSAL: Initiate restock sequence #51-A</p>
                     <p className="text-white/20 mt-4 animate-pulse">_</p>
                  </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
