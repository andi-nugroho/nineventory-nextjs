"use client";

import { PremiumNavigation } from "@/components/landing/PremiumNavigation";
import { PremiumHero } from "@/components/landing/PremiumHero";
import { PremiumFeatures } from "@/components/landing/PremiumFeatures";
import { PremiumContact } from "@/components/landing/PremiumContact";
import { PremiumFooter } from "@/components/landing/PremiumFooter";
import Image from "next/image";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-white dark:bg-neutral-950 noise-overlay selection:bg-primary/30 selection:text-primary transition-colors duration-500">
      <PremiumNavigation />
      
      <div className="relative z-10">
        <PremiumHero />
        
        {/* Customer Trust Marquee */}
        <section id="customers" className="py-24 border-y border-foreground/5 bg-foreground/[0.01]">
          <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Nodes Active</span>
             <h2 className="text-sm font-black tracking-widest uppercase text-foreground/30">Integrated with Industry Standards</h2>
          </div>
          <div className="flex marquee-reverse whitespace-nowrap overflow-hidden py-10">
             {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-20 items-center px-10">
                   <Image src="/assets/images/github.svg" alt="GitHub" width={120} height={30} className="h-8 w-auto opacity-20 hover:opacity-100 dark:invert transition-all grayscale" />
                   <Image src="/assets/images/laravel.svg" alt="Laravel" width={120} height={30} className="h-8 w-auto opacity-20 hover:opacity-100 dark:invert transition-all grayscale" />
                   <Image src="/assets/images/openai.svg" alt="OpenAI" width={120} height={30} className="h-8 w-auto opacity-20 hover:opacity-100 dark:invert transition-all grayscale" />
                   <Image src="/assets/images/column.svg" alt="Column" width={120} height={30} className="h-8 w-auto opacity-20 hover:opacity-100 dark:invert transition-all grayscale" />
                   {/* Add dummy logs/text for filler */}
                   <span className="text-4xl font-display font-black text-foreground/5">Vercel</span>
                   <span className="text-4xl font-display font-black text-foreground/5">Supabase</span>
                   <span className="text-4xl font-display font-black text-foreground/5">PostgreSQL</span>
                </div>
             ))}
          </div>
        </section>

        <PremiumFeatures />

        {/* Global Reach / Why Us Section Reinterpreted */}
        <section id="about" className="py-32 bg-white dark:bg-neutral-950 flex flex-col items-center">
           <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24 items-center">
              <div className="relative">
                 <div className="aspect-square relative rounded-full border border-foreground/5 p-8 group">
                    <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-50 opacity-0 group-hover:opacity-100 transition-all duration-700" />
                    <div className="relative w-full h-full rounded-full border border-foreground/10 overflow-hidden flex items-center justify-center">
                       <Image src="/assets/images/world.png" alt="" fill className="object-cover opacity-20 hover:scale-110 transition-transform duration-[2s]" />
                       <div className="relative z-10 text-center space-y-2">
                          <p className="text-6xl font-display font-black">127</p>
                          <p className="text-[10px] font-black uppercase tracking-[0.3em]">Operational Sectors</p>
                       </div>
                    </div>
                 </div>
              </div>
              <div>
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6 block">Our Vision</span>
                 <h2 className="text-5xl lg:text-7xl font-display font-black underline decoration-primary/20 underline-offset-[12px] tracking-tighter mb-10">Global Asset <br/>Lifecycle</h2>
                 <p className="text-lg text-muted-foreground font-medium leading-relaxed mb-12 max-w-lg">
                    NINEVENTORY operates at the intersection of logistics and technology. We believe in providing the tools to map every single asset in your organization, no matter where it is.
                 </p>
                 <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-foreground">Secure Vault</h4>
                       <p className="text-xs text-muted-foreground font-medium">Data is encrypted at rest and in transit using advanced protocols.</p>
                    </div>
                    <div className="space-y-2">
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-foreground">Open Relay</h4>
                       <p className="text-xs text-muted-foreground font-medium">Connect external services via our robust API infrastructure.</p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        <PremiumContact />
        <PremiumFooter />
      </div>

      {/* Background Decorative Element */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,102,38,0.05),transparent_70%)]" />
    </main>
  );
}
