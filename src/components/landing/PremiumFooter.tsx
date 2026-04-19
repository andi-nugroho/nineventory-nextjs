"use client";

import Link from "next/link";
import { Github, Twitter, Youtube, ArrowUpRight } from "lucide-react";

export function PremiumFooter() {
  return (
    <footer className="bg-white dark:bg-neutral-950 border-t border-foreground/5 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-16">
          <div className="lg:col-span-3 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="font-display font-black text-2xl tracking-tighter">
                 NINE<span className="text-primary">VENTORY</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed max-w-sm">
              The definitive protocol for modern IT asset management. Scale your inventory flow with intelligent systems and robust infrastructure.
            </p>
            <div className="flex gap-3">
               <SocialLink icon={<Github size={16} />} href="#" />
               <SocialLink icon={<Twitter size={16} />} href="#" />
               <SocialLink icon={<Youtube size={16} />} href="#" />
            </div>
          </div>
          
          <FooterColumn title="System" links={[
             { name: "Features", href: "#features" },
             { name: "Intelligence", href: "#about" },
             { name: "Pricing", href: "#" },
             { name: "API Docs", href: "#" }
          ]} />

          <FooterColumn title="Organization" links={[
             { name: "About Us", href: "#" },
             { name: "Careers", href: "#" },
             { name: "Security", href: "#" },
             { name: "Terms", href: "#" }
          ]} />

          <FooterColumn title="Support" links={[
             { name: "Contact", href: "#contact" },
             { name: "Help Center", href: "#" },
             { name: "Status", href: "#" },
             { name: "Protocol", href: "#" }
          ]} />
        </div>

        <div className="mt-16 pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">
            &copy; 2026 NINEVENTORY. Engineered by Intelligence. All sessions recorded.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/20">
             <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                <span>V4.2.0-STABLE</span>
             </div>
             <span>US-EAST-ACTIVE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string, links: { name: string, href: string }[] }) {
  return (
    <div className="space-y-5">
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group">
              {link.name}
              <ArrowUpRight size={10} className="opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({ icon, href }: { icon: any, href: string }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 rounded-lg bg-foreground/[0.03] flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"
    >
      {icon}
    </a>
  );
}
