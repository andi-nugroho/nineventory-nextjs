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
  CheckCircle2,
  Settings,
  Database,
  BarChart,
  MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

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
      {/* Background Patterns */}
      <div className="fixed inset-0 -z-30 animated-gradient"></div>
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(140%_120%_at_50%_0%,transparent_60%,rgba(0,0,0,0.85))]"></div>
      <div className="fixed inset-0 -z-10 grid-overlay opacity-30 pointer-events-none"></div>

      {/* Navbar Container */}
      <header id="navbar" className={cn(
        "fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ease-in-out px-4 py-4 md:px-6",
      )}>
        <div className="mx-auto max-w-7xl">
          <div 
            className={cn(
              "mx-auto flex items-center justify-between rounded-full border transition-all duration-500 ease-in-out px-6 py-3",
              isScrolled 
                ? "bg-black/70 backdrop-blur-xl border-white/10 shadow-2xl" 
                : "bg-transparent border-transparent"
            )}
            id="navbarInner"
          >
            <Link href="/" className="flex items-center gap-3">
              <img src="/favicon.svg" alt="NINEVENTORY" className="h-8 w-8" />
              <span className="text-xl font-bold tracking-tighter bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">NINEVENTORY</span>
            </Link>

            <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
              <Link href="#features" className="hover:text-white transition-colors duration-300">Features</Link>
              <Link href="#customers" className="hover:text-white transition-colors duration-300">Customers</Link>
              <Link href="#about" className="hover:text-white transition-colors duration-300">About</Link>
              <Link href="#contact" className="hover:text-white transition-colors duration-300">Contact</Link>
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <Link href="/login" className="rounded-full px-4 py-2 text-sm text-white/80 hover:text-white transition-colors duration-300">Sign in</Link>
              <Link href="/register" className="rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-red-500/50 hover:scale-105 active:scale-95 italic overflow-hidden relative group">
                <span className="relative z-10 uppercase tracking-wider">Get Started</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>
            </div>

            <button 
              className="md:hidden rounded-full bg-white/10 p-2 text-sm hover:bg-white/20 transition-colors duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 mx-4 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <nav className="flex flex-col p-6 gap-4">
                <Link href="#features" onClick={() => setMobileMenuOpen(false)} className="text-white/70 hover:text-white font-bold py-2 border-b border-white/5">Features</Link>
                <Link href="#customers" onClick={() => setMobileMenuOpen(false)} className="text-white/70 hover:text-white font-bold py-2 border-b border-white/5">Customers</Link>
                <Link href="#about" onClick={() => setMobileMenuOpen(false)} className="text-white/70 hover:text-white font-bold py-2 border-b border-white/5">About</Link>
                <Link href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-white/70 hover:text-white font-bold py-2 border-b border-white/5">Contact</Link>
                <div className="flex flex-col gap-3 pt-2">
                  <Link href="/login" className="text-center text-white/70 py-3 font-bold border border-white/10 rounded-xl">Sign In</Link>
                  <Link href="/register" className="text-center bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 font-black rounded-xl italic uppercase tracking-widest shadow-lg shadow-red-600/20">Get Started</Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      
      {/* Hero Section */}
      <section id="hero" className="relative isolate min-h-screen flex items-center justify-center pt-20">
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white/70 ring-1 ring-white/10 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 subtle-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> Smart Inventory
            </span>
            
            <h1 className="mt-8 font-sans text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl leading-[1.1]">
              Manage Your Inventory<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600 drop-shadow-[0_0_20px_rgba(239,68,68,0.3)]">with Intelligence</span>
            </h1>
            
            <p className="mx-auto mt-8 max-w-2xl text-lg md:text-xl text-white/70 font-medium leading-relaxed">
              The essential toolkit for managing your inventory—from tracking items to AI-powered insights. Streamline your workflow with NINEVENTORY.
            </p>
            
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-red-600 to-orange-600 px-10 py-4 text-base font-black uppercase tracking-widest text-white shadow-xl shadow-red-600/20 transition-all hover:shadow-red-600/50 hover:scale-105 active:scale-95 italic">
                Get Started Free
              </Link>
              <Link href="#features" className="inline-flex items-center justify-center rounded-full border border-white/20 px-10 py-4 text-base font-black uppercase tracking-widest text-white/90 backdrop-blur hover:bg-white/5 hover:border-white/40 transition-all duration-300">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="absolute bottom-0 left-0 right-0 z-0 flex items-end justify-center gap-1 px-4 h-32 md:h-40 opacity-40">
           {[90, 75, 85, 60, 95, 70, 80, 55, 100, 55, 80, 70, 95, 60, 85, 75, 90].map((h, i) => (
             <div 
               key={i} 
               className={cn(
                 "pillar w-2 md:w-3 rounded-t-full transition-all duration-1000",
                 i % 2 === 0 ? "bg-gradient-to-t from-red-500/60 to-transparent" : "bg-gradient-to-t from-orange-500/60 to-transparent"
               )} 
               style={{ '--pillar-height': `${h}%`, animationDelay: `${i * 0.1}s` } as any}
             ></div>
           ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 md:py-40 bg-black relative">
        <div className="mx-auto max-w-5xl space-y-20 px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 grid items-center gap-8 md:grid-cols-2 lg:gap-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black italic tracking-tighter leading-tight">The <span className="text-red-600 underline decoration-red-600/20 underline-offset-8">NINEVENTORY</span> ecosystem brings together our models</h2>
            <p className="max-w-sm sm:ml-auto text-white/50 text-lg font-medium leading-relaxed">Empower your team with workflows that adapt to your needs, whether you prefer real-time tracking or AI-powered interface.</p>
          </motion.div>
          
          {/* Main Dashboard Preview Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[2.5rem] p-4 bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-white/5 shadow-3xl shadow-red-500/5 group"
          >
            <div className="aspect-[21/9] relative bg-zinc-900/50 rounded-[2rem] overflow-hidden border border-white/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-6">
                  <div className="relative">
                    <BarChart3 className="w-32 h-32 mx-auto text-red-500/20 group-hover:text-red-500/40 transition-colors duration-700" />
                    <div className="absolute inset-0 bg-red-500/20 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  </div>
                  <p className="text-white/30 text-xs font-black uppercase tracking-[0.3em]">Proprietary Analytics Protocol</p>
                </div>
              </div>
              <div className="bg-gradient-to-t from-black via-transparent absolute inset-0 to-transparent opacity-60"></div>
              
              {/* Decorative elements */}
              <div className="absolute top-8 left-8 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                <div className="w-3 h-3 rounded-full bg-orange-500/40"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/40"></div>
              </div>
            </div>
          </motion.div>
          
          {/* Feature Cards Grid (4 Columns) */}
          <div className="relative mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <FeatureCard 
              icon={<Zap className="w-5 h-5 text-red-500" />}
              title="Fast"
              description="Lightning-fast inventory tracking helping developers and businesses innovate."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Settings className="w-5 h-5 text-orange-500" />}
              title="Powerful"
              description="Robust system supporting entire helping developers and businesses scale."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Shield className="w-5 h-5 text-red-500" />}
              title="Security"
              description="Enterprise-grade security helping developers businesses innovate safely."
              delay={0.3}
            />
            <FeatureCard 
              icon={<MessageSquare className="w-5 h-5 text-orange-500" />}
              title="AI Powered"
              description="Smart AI chatbot helping developers businesses innovate efficiently."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Customers Section */}
      <section id="customers" className="relative py-32 bg-black overflow-hidden italic">
        {/* World Map Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src="/assets/images/world.png" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl md:text-4xl font-black mb-20 text-white font-heading italic">Trusted by <span className="text-red-500">Leading Companies</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24 items-center justify-items-center">
            <Image src="/assets/images/github.svg" alt="GitHub" width={140} height={40} className="h-8 md:h-10 w-auto opacity-40 hover:opacity-100 transition-all duration-500 filter invert grayscale hover:grayscale-0 hover:scale-110" />
            <Image src="/assets/images/laravel.svg" alt="Laravel" width={140} height={40} className="h-8 md:h-10 w-auto opacity-40 hover:opacity-100 transition-all duration-500 filter invert grayscale hover:grayscale-0 hover:scale-110" />
            <Image src="/assets/images/openai.svg" alt="OpenAI" width={140} height={40} className="h-8 md:h-10 w-auto opacity-40 hover:opacity-100 transition-all duration-500 filter invert grayscale hover:grayscale-0 hover:scale-110" />
            <Image src="/assets/images/column.svg" alt="Column" width={140} height={40} className="h-8 md:h-10 w-auto opacity-40 hover:opacity-100 transition-all duration-500 filter invert grayscale hover:grayscale-0 hover:scale-110" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 bg-gradient-to-b from-black to-[#050505] overflow-hidden">
        {/* Secondary Background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <Image src="/assets/images/world-light.png" alt="" fill className="object-cover" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="text-center space-y-4 mb-20 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black italic tracking-tighter">Why Choose <span className="text-red-600 underline underline-offset-8 decoration-white/10">NINEVENTORY?</span></h2>
            <p className="text-white/40 font-medium tracking-wide">Redesigning the paradigm of IT asset management with modern architecture and intelligent automation.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <AboutCard 
              icon={<CheckCircle2 className="w-8 h-8 text-white" />}
              title="Easy to Use"
              description="Intuitive interface designed for seamless inventory management with minimal learning curve."
              delay={0.1}
            />
            <AboutCard 
              icon={<Zap className="w-8 h-8 text-white" />}
              title="Real-time Updates"
              description="Track your inventory changes instantly with live synchronization across all devices and users."
              delay={0.2}
            />
            <AboutCard 
              icon={<Cpu className="w-8 h-8 text-white" />}
              title="AI Assistant"
              description="Get instant help with our intelligent chatbot powered by advanced Large Language Models."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 md:py-48 bg-black flex items-center justify-center overflow-hidden">
        {/* Blob Overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none rotate-180">
          <Image src="/assets/images/blob_https___thevault.png" alt="" fill className="object-cover scale-150" />
        </div>
        
        <div className="relative mx-auto max-w-5xl w-full px-6">
          <div className="relative rounded-[3rem] border border-white/10 bg-black/40 backdrop-blur-3xl p-8 md:p-16 shadow-[0_0_100px_rgba(239,68,68,0.1)] group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-[120px] rounded-full -z-10 group-hover:bg-red-600/20 transition-all duration-700"></div>
            
            <div className="mb-16 text-center space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black italic tracking-widest uppercase text-red-500">Contact Protocol</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4 italic">Get in <span className="text-orange-500">touch</span></h2>
              <p className="text-white/50 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
                If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <ContactInfoCard 
                icon={<Mail className="w-5 h-5 text-white" />}
                label="Email"
                value="contact@nineventory.com"
                color="red"
              />
              <ContactInfoCard 
                icon={<Phone className="w-5 h-5 text-white" />}
                label="Phone"
                value="+62 812 3456 7890"
                color="orange"
              />
              <ContactInfoCard 
                icon={<MapPin className="w-5 h-5 text-white" />}
                label="Address"
                value="Jakarta, Indonesia"
                color="red"
              />
            </div>

            <form className="w-full space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-white/40 ml-1">Your Identity</label>
                  <input 
                    type="text" 
                    className="w-full px-8 py-5 rounded-2xl bg-white/[0.03] border border-white/5 text-white placeholder:text-white/20 focus:border-red-500/50 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all font-medium text-lg"
                    placeholder="Full name"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-white/40 ml-1">Communication</label>
                  <input 
                    type="email" 
                    className="w-full px-8 py-5 rounded-2xl bg-white/[0.03] border border-white/5 text-white placeholder:text-white/20 focus:border-red-500/50 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all font-medium text-lg"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-white/40 ml-1">Phone Reference</label>
                <input 
                  type="tel" 
                  className="w-full px-8 py-5 rounded-2xl bg-white/[0.03] border border-white/5 text-white placeholder:text-white/20 focus:border-red-500/50 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all font-medium text-lg"
                  placeholder="+62 812 3456 7890"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-sm font-medium text-white/80">Transmission Content</label>
                <textarea 
                  rows={6} 
                  className="w-full px-8 py-6 rounded-2xl bg-white/[0.03] border border-white/5 text-white placeholder:text-white/20 focus:border-red-500/50 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all resize-none font-medium text-lg leading-relaxed"
                  placeholder="Tell us about your project or inquiry..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 px-10 py-6 text-base font-black uppercase tracking-[0.2em] text-white shadow-2xl transition-all hover:shadow-red-500/50 hover:scale-[1.01] active:scale-[0.98] italic"
              >
                Launch Discovery Transmit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 py-24 italic relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent"></div>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <Image src="/assets/images/logo.svg" alt="Vault" width={100} height={20} className="h-6 w-auto" />
              </div>
              <p className="text-white/30 text-sm leading-relaxed font-medium">
                Designing the standard for IT asset management. Powered by AI, scaled for excellence.
              </p>
              <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all cursor-pointer">
                    <Mail size={16} />
                 </div>
                 <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all cursor-pointer">
                    <Phone size={16} />
                 </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white/50 mb-10">Product</h4>
              <ul className="space-y-4 text-white/30 text-sm font-medium">
                <li><Link href="#" className="hover:text-red-500 transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-red-500 transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-red-500 transition-colors">Security</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white/50 mb-10">Company</h4>
              <ul className="space-y-4 text-white/30 text-sm font-medium">
                <li><Link href="#" className="hover:text-red-500 transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-red-500 transition-colors">Intelligence Blog</Link></li>
                <li><Link href="#" className="hover:text-red-500 transition-colors">Career Path</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white/50 mb-10">Compliance</h4>
              <ul className="space-y-4 text-white/30 text-sm font-medium">
                <li><Link href="#" className="hover:text-red-500 transition-colors">Privacy Protocol</Link></li>
                <li><Link href="#" className="hover:text-red-500 transition-colors">Terms of Ops</Link></li>
                <li><Link href="#" className="hover:text-red-500 transition-colors">License Key</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-24 pt-10 border-t border-white/5 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-[10px] uppercase font-black tracking-[0.4em]">&copy; 2026 NINEVENTORY. Engineered with Excellence.</p>
            <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-white/10">
               <span>V4.2.0-STABLE</span>
               <span>SYSTEMS NOMINAL</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="space-y-6 p-8 rounded-3xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 hover:border-red-500/20 hover:bg-white/[0.05] transition-all duration-500 group"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-white/5 group-hover:scale-110 group-hover:bg-red-500 transition-all duration-500">
           {icon}
        </div>
        <h3 className="text-xl font-black italic font-heading tracking-tight">{title}</h3>
      </div>
      <p className="text-white/40 text-sm font-medium leading-relaxed group-hover:text-white/60 transition-colors">{description}</p>
      <div className="pt-2">
         <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-red-600 to-transparent transition-all duration-700"></div>
      </div>
    </motion.div>
  );
}

function AboutCard({ icon, title, description, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="text-center space-y-8 p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500 group"
    >
      <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center shadow-xl shadow-red-600/10 group-hover:rotate-12 transition-transform duration-500">
        {icon}
      </div>
      <div className="space-y-4">
        <h3 className="text-2xl font-black italic font-heading tracking-tight text-white">{title}</h3>
        <p className="text-white/40 leading-relaxed font-medium">{description}</p>
      </div>
    </motion.div>
  );
}

function ContactInfoCard({ icon, label, value, color }: any) {
  return (
    <div className={cn(
      "flex items-start gap-5 p-6 rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 transition-all duration-500 group hover:scale-[1.02]",
      color === "red" ? "hover:border-red-500/30" : "hover:border-orange-500/30"
    )}>
      <div className={cn(
        "flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12",
        color === "red" ? "bg-red-500 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]" : "bg-orange-500 group-hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
      )}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-2">{label}</p>
        <p className="text-base text-white font-black italic tracking-tight truncate">{value}</p>
      </div>
    </div>
  );
}
