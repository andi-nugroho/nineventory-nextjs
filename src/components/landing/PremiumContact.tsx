"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export function PremiumContact() {
  return (
    <section id="contact" className="py-32 relative bg-white dark:bg-neutral-950 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-foreground" style={{ top: '25%' }} />
        <div className="absolute top-0 left-0 w-full h-px bg-foreground" style={{ top: '50%' }} />
        <div className="absolute top-0 left-0 w-full h-px bg-foreground" style={{ top: '75%' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6 block">Communication</span>
            <h2 className="text-5xl lg:text-7xl font-display font-black underline decoration-primary/20 underline-offset-[12px] tracking-tighter mb-12">
              Connect to the <br/>Terminal
            </h2>
            
            <p className="text-lg text-muted-foreground font-medium leading-relaxed max-w-md mb-16">
              Reach out to our intelligence team for protocol support or enterprise inquiries. We maintain active sessions 24/7.
            </p>

            <div className="space-y-10">
              <ContactInfo icon={<Mail size={20} />} label="Transmission Channel" value="contact@nineventory.com" />
              <ContactInfo icon={<Phone size={20} />} label="Voice Protocol" value="+62 812 3456 7890" />
              <ContactInfo icon={<MapPin size={20} />} label="Command Center" value="Jakarta, Indonesia" />
            </div>
          </div>

          <div className="bg-neutral-50 dark:bg-black/50 p-8 lg:p-12 rounded-[2.5rem] border border-foreground/5 noise-overlay relative">
             <form className="space-y-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                   <InputField label="Identity Name" placeholder="Full name" />
                   <InputField label="Relay Email" placeholder="your@email.com" type="email" />
                </div>
                <InputField label="Subject Protocol" placeholder="Inquiry topic" />
                <div className="space-y-3">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Message Content</label>
                   <textarea 
                     rows={5} 
                     className="w-full bg-white dark:bg-neutral-950 border border-foreground/10 rounded-2xl p-6 text-sm placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all resize-none font-medium"
                     placeholder="Tell us about your requirements..."
                   />
                </div>
                <button className="w-full bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20">
                   Transmit Signal
                   <Send size={18} />
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
        <p className="text-lg font-display font-black tracking-tight">{value}</p>
      </div>
    </div>
  );
}

function InputField({ label, placeholder, type = "text" }: { label: string, placeholder: string, type?: string }) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">{label}</label>
      <input 
        type={type} 
        className="w-full h-14 bg-white dark:bg-neutral-950 border border-foreground/10 rounded-2xl px-6 text-sm placeholder:text-muted-foreground/30 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium"
        placeholder={placeholder}
      />
    </div>
  );
}
