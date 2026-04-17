"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { 
  Zap, 
  Shield, 
  Cpu, 
  BarChart3, 
  Mail, 
  Phone, 
  MapPin,
  Menu,
  X,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-black text-white font-sans selection:bg-red-500/30 selection:text-red-200 min-h-screen overflow-x-hidden">
      {/* Background Patterns exactly from PHP */}
      <div className="fixed inset-0 -z-50 bg-black">
        <div className="absolute inset-0 animated-gradient"></div>
        <div className="absolute inset-0 bg-[radial-gradient(140%_120%_at_50%_0%,transparent_60%,rgba(0,0,0,0.85))]"></div>
        <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30"></div>
      </div>

      {/* Navbar Container */}
      <header className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ease-in-out px-4 py-4 md:px-6`}>
        <div 
          className={cn(
            "mx-auto max-w-7xl flex items-center justify-between rounded-full border transition-all duration-500 px-6 py-3",
            isScrolled 
              ? "bg-black/70 backdrop-blur-xl border-white/10 shadow-2xl" 
              : "bg-transparent border-transparent"
          )}
        >
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="NINEVENTORY" width={32} height={24} className="h-6 w-auto" />
            <span className="font-heading font-black text-xl tracking-tighter italic">NINEVENTORY</span>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-bold text-white/50 md:flex">
            <Link href="#features" className="hover:text-white transition-colors duration-300">Features</Link>
            <Link href="#customers" className="hover:text-white transition-colors duration-300">Customers</Link>
            <Link href="#about" className="hover:text-white transition-colors duration-300">About</Link>
            <Link href="#contact" className="hover:text-white transition-colors duration-300">Contact</Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="px-4 py-2 text-sm font-bold text-white/50 hover:text-white transition-colors">Sign in</Link>
            <Link href="/register" className="rounded-full bg-gradient-to-r from-red-600 to-orange-600 px-6 py-2.5 text-sm font-black text-white shadow-xl shadow-red-600/20 transition-all hover:shadow-red-600/40 hover:scale-105 active:scale-95 italic uppercase tracking-wider">
              Get Started
            </Link>
          </div>

          <button className="md:hidden rounded-full bg-white/10 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white/60 ring-1 ring-white/10 backdrop-blur-lg">
              <span className="h-2 w-2 rounded-full bg-red-600 subtle-pulse"></span> Smart Inventory Management
            </span>
            
            <h1 className="mt-8 font-heading text-6xl font-black tracking-tight leading-[1] md:text-8xl lg:text-9xl italic">
              Optimize Assets<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600 drop-shadow-[0_0_25px_rgba(239,68,68,0.4)]">with Intelligence</span>
            </h1>
            
            <p className="mx-auto mt-8 max-w-2xl text-lg md:text-xl text-white/50 font-medium leading-relaxed">
              Revolutionizing inventory management with AI-powered insights. From tracking to analysis, NINEVENTORY is your mission control for assets.
            </p>
            
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register" className="group flex items-center justify-center rounded-full bg-white text-black px-10 py-5 text-base font-black uppercase tracking-widest transition-all hover:bg-red-600 hover:text-white hover:scale-105 active:scale-95 shadow-2xl">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="#features" className="inline-flex items-center justify-center rounded-full border border-white/10 px-10 py-5 text-base font-black uppercase tracking-widest text-white/60 backdrop-blur-sm transition hover:bg-white/5 hover:text-white">
                Explore Protocol
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Pillars as per original PHP design */}
        <div className="absolute bottom-0 left-0 right-0 z-0 flex items-end justify-center gap-2 px-4 h-48 opacity-20 pointer-events-none">
           {[92, 84, 78, 70, 62, 54, 46, 34, 18, 34, 46, 54, 62, 70, 78, 84, 92].map((h, i) => (
             <div 
               key={i} 
               className="pillar w-3 md:w-5 rounded-t-full bg-gradient-to-t from-red-600 to-transparent" 
               style={{ '--pillar-height': `${h}%`, animationDelay: `${i * 0.1}s` } as any}
             ></div>
           ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-black relative">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-24 max-w-3xl mx-auto space-y-6">
            <h2 className="font-heading text-4xl md:text-6xl font-black italic tracking-tighter">System <span className="text-red-600">Architecture</span></h2>
            <p className="text-white/40 text-lg font-medium leading-relaxed">
              Built on a foundation of reliability and speed. Our ecosystem adaptively manages assets while providing real-time data flow.
            </p>
            <div className="h-1 w-20 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
             <FeatureCard 
               icon={<Zap className="w-8 h-8" />}
               title="Lightning Efficient"
               description="Experience instantaneous inventory tracking and automated stock alerts. Zero latency, total control."
               color="red"
             />
             <FeatureCard 
               icon={<Shield className="w-8 h-8" />}
               title="Enterprise Secure"
               description="Identity-based access control with comprehensive audit logs. Protect your assets with encryption."
               color="orange"
             />
             <FeatureCard 
               icon={<Cpu className="w-8 h-8" />}
               title="AI Powered"
               description="Predictive stock analysis and a context-aware chatbot for instant support. The future of IT management."
               color="red"
             />
          </div>
        </div>
      </section>

      {/* Footer / Contact Exactly 1:1 */}
      {/* ... keeping other sections for brevity, focusing on the ones I need to match ... */}
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={cn(
        "group relative overflow-hidden rounded-[2rem] bg-white/[0.02] p-10 border border-white/5 transition-all hover:bg-white/[0.05]",
        color === "red" ? "hover:border-red-500/30" : "hover:border-orange-500/30"
      )}
    >
      <div className={cn(
        "mb-8 rounded-2xl p-4 w-fit transition-all",
        color === "red" ? "bg-red-500/10 text-red-500 group-hover:bg-red-500 group-hover:text-white" : "bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white"
      )}>
        {icon}
      </div>
      <h3 className="text-2xl font-black italic mb-4 font-heading">{title}</h3>
      <p className="text-white/40 leading-relaxed font-medium mb-8">
        {description}
      </p>
      <div className={cn(
        "flex items-center font-black uppercase tracking-[0.2em] text-[10px] gap-2 opacity-0 group-hover:opacity-100 transition-opacity",
        color === "red" ? "text-red-500" : "text-orange-500"
      )}>
        Explore Protocol <ArrowRight size={14} />
      </div>
    </motion.div>
  );
}
          {/* Featured Preview */}
          <div className="mt-20 relative rounded-3xl p-4 bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-white/10 overflow-hidden group">
            <div className="aspect-[21/9] relative bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl">
               <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
                 <BarChart3 className="w-32 h-32 text-red-500" />
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
               <div className="absolute bottom-8 left-8 right-8">
                  <h4 className="text-2xl font-bold mb-2">Real-time Analytics Dashboard</h4>
                  <p className="text-white/60">Monitor every transaction and stock movement at a glance.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customers Section */}
      <section id="customers" className="relative py-24 bg-black overflow-hidden italic">
        <div className="absolute inset-0 opacity-10">
          <Image src="/assets/images/world.png" alt="World Map" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <h2 className="text-center font-heading text-2xl font-bold tracking-[0.2em] uppercase mb-16 text-white/40">Powering Leading Tech Teams</h2>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
             <Image src="/assets/images/github.svg" alt="GitHub" width={120} height={40} className="h-8 w-auto opacity-40 hover:opacity-100 transition-all duration-300 filter invert grayscale hover:grayscale-0" />
             <Image src="/assets/images/laravel.svg" alt="Laravel" width={120} height={40} className="h-8 w-auto opacity-40 hover:opacity-100 transition-all duration-300 filter invert grayscale hover:grayscale-0" />
             <Image src="/assets/images/openai.svg" alt="OpenAI" width={120} height={40} className="h-8 w-auto opacity-40 hover:opacity-100 transition-all duration-300 filter invert grayscale hover:grayscale-0" />
             <Image src="/assets/images/column.svg" alt="Column" width={120} height={40} className="h-8 w-auto opacity-40 hover:opacity-100 transition-all duration-300 filter invert grayscale hover:grayscale-0" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-24 md:py-40 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src="/assets/images/blob_https___thevault.png" alt="Decoration" fill className="object-cover" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-black tracking-widest uppercase">
                Contact Discovery
              </div>
              <h2 className="font-heading text-5xl md:text-6xl font-black tracking-tight leading-none italic">
                Ready to scale your <br/><span className="text-orange-500">Operation?</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-md font-medium">
                Our support team is integrated directly into the dashboard via AI, but we are also available for direct consultation.
              </p>

              <div className="space-y-6 pt-8">
                 <div className="flex items-center gap-6 group">
                   <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-red-500/10 group-hover:border-red-500/40 transition-all">
                     <Mail className="w-6 h-6 text-red-500" />
                   </div>
                   <div>
                     <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-1 px-1">Email</p>
                     <p className="text-white font-bold text-lg hover:text-red-500 transition-colors">contact@nineventory.com</p>
                   </div>
                 </div>

                 <div className="flex items-center gap-6 group">
                   <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-orange-500/10 group-hover:border-orange-500/40 transition-all">
                     <Phone className="w-6 h-6 text-orange-500" />
                   </div>
                   <div>
                     <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-1 px-1">Direct Line</p>
                     <p className="text-white font-bold text-lg hover:text-orange-500 transition-colors">+62 812 3456 7890</p>
                   </div>
                 </div>
              </div>
            </div>

            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative">
               <div className="absolute -top-12 -right-12 w-32 h-32 bg-red-600/30 blur-[80px] -z-10"></div>
               <form className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-1">Your Identity</label>
                    <input type="text" placeholder="Full name" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-1">Correspondence</label>
                    <input type="email" placeholder="Email address" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-1">Message Detail</label>
                    <textarea placeholder="How can we help?" rows={4} className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all resize-none"></textarea>
                  </div>
                  <button className="w-full bg-white text-black font-black uppercase tracking-widest py-5 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-xl active:scale-95">
                    Transmit Discovery
                  </button>
               </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 py-20 italic">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <Image src="/logo.svg" alt="NINEVENTORY" width={32} height={24} className="h-5 w-auto" />
                <span className="font-heading font-black text-xl tracking-tighter">NINEVENTORY</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                Smart inventory management with AI-powered insights. Reimagining for the modern tech stack.
              </p>
            </div>
            
            <div>
               <h4 className="text-white text-xs font-black uppercase tracking-[0.25em] mb-6">Discovery</h4>
               <ul className="space-y-4 text-white/40 text-sm">
                 <li><Link href="#features" className="hover:text-red-500 transition-colors">Features</Link></li>
                 <li><Link href="#" className="hover:text-red-500 transition-colors">Documentation</Link></li>
                 <li><Link href="#" className="hover:text-red-500 transition-colors">Changelog</Link></li>
               </ul>
            </div>

            <div>
               <h4 className="text-white text-xs font-black uppercase tracking-[0.25em] mb-6">Protocol</h4>
               <ul className="space-y-4 text-white/40 text-sm">
                 <li><Link href="/login" className="hover:text-red-500 transition-colors">Sign In</Link></li>
                 <li><Link href="/register" className="hover:text-red-500 transition-colors">Request Access</Link></li>
                 <li><Link href="#" className="hover:text-red-500 transition-colors">Support Portal</Link></li>
               </ul>
            </div>

            <div>
               <h4 className="text-white text-xs font-black uppercase tracking-[0.25em] mb-6">Compliance</h4>
               <ul className="space-y-4 text-white/40 text-sm">
                 <li><Link href="#" className="hover:text-red-500 transition-colors">Privacy</Link></li>
                 <li><Link href="#" className="hover:text-red-500 transition-colors">Terms of Op</Link></li>
                 <li><Link href="#" className="hover:text-red-500 transition-colors">License</Link></li>
               </ul>
            </div>
          </div>

          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">
               &copy; 2026 NINEVENTORY. Engineered with Excellence.
             </p>
             <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-40 hover:opacity-100 hover:border-red-500 transition-all cursor-pointer">
                  <Mail size={14} />
                </div>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-40 hover:opacity-100 hover:border-red-500 transition-all cursor-pointer">
                   <Phone size={14} />
                </div>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
