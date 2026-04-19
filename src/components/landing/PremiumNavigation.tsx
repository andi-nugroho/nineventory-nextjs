"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Intelligence", href: "#about" },
  { name: "Identity", href: "#customers" },
  { name: "Terminal", href: "#contact" },
];

export function PremiumNavigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-6",
        isScrolled 
          ? "bg-white/70 dark:bg-neutral-950/70 backdrop-blur-2xl" 
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img src="/favicon.svg" alt="" className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all" />
            <span className="font-display font-black text-xl tracking-tighter">
              NINE<span className="text-primary">VENTORY</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 hover:text-primary transition-all relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-6">
          <Link 
            href="/login" 
            className="hidden md:block text-xs font-black uppercase tracking-widest hover:text-primary transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="hidden md:flex bg-primary text-white px-8 h-12 rounded-full items-center justify-center text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-all"
          >
            Access System
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-neutral-950 border-t border-foreground/5 p-8 md:hidden shadow-2xl"
          >
             <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-display font-black tracking-tighter"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-6 border-t border-foreground/5 flex gap-4">
                   <Link href="/login" className="flex-1 h-12 border border-foreground/10 rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest">Sign in</Link>
                   <Link href="/register" className="flex-1 h-12 bg-primary text-white rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest">Join</Link>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
