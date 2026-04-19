"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { 
  Sparkles, 
  X, 
  Bot, 
  User, 
  Send, 
  ChevronDown 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const [input, setInput] = useState("");
  
  useEffect(() => {
    setMounted(true);
  }, []);

  // Menyesuaikan dengan pola khusus yang ada di src/app/(dashboard)/chatbot/page.tsx
  const chat = useChat({ api: "/api/chat" } as any) as any;
  const { messages = [], sendMessage, isLoading, error } = chat;

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  if (!mounted) return null;

  const handleSuggestionClick = async (text: string) => {
    if (isLoading) return;
    try {
        await sendMessage({ text });
    } catch (err) {
        console.error("Communication error:", err);
    }
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const text = input;
    setInput("");
    try {
        await sendMessage({ text });
    } catch (err) {
        console.error("Manual send error:", err);
    }
  };

  const suggestions = [
    "📦 Bagaimana cara meminjam barang?",
    "🔍 Apa saja barang yang tersedia?",
    "↩️ Bagaimana cara mengembalikan barang?",
    "⏱️ Berapa lama durasi peminjaman?"
  ];

  return (
    <>
      {/* Floating Trigger */}
      <div className="fixed bottom-6 right-6 z-[9999]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl",
            isOpen ? "rotate-90 bg-zinc-800" : "bg-gradient-to-br from-orange-500 to-red-600 shadow-orange-500/50"
          )}
        >
          {isOpen ? <X className="w-8 h-8 text-white" /> : <Sparkles className="w-8 h-8 text-white" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[400px] sm:w-[450px] z-[9998] pointer-events-auto"
          >
            <div className="flex flex-col h-[600px] rounded-3xl bg-zinc-950 border border-white/10 shadow-2xl overflow-hidden ring-1 ring-white/5">
              {/* Terminal Header */}
              <div className="p-5 flex items-center justify-between bg-zinc-900/50 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">NINE AI / OPERATIVE SYSTEM</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white">
                    <ChevronDown className="w-5 h-5" />
                </button>
              </div>

              {/* Data Stream Area */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-zinc-950/50 scroll-smooth">
                {/* Greeting (If empty) */}
                {messages.length === 0 && (
                   <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-xl bg-orange-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                          <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="p-4 rounded-2xl bg-zinc-900 border border-white/5 text-zinc-100 text-sm leading-relaxed rounded-tl-none">
                          Halo Operative! Saya asisten intelijen NINEVENTORY. Bagaimana saya bisa membantu Anda hari ini? ⚡
                      </div>
                   </div>
                )}

                {messages.map((m: any) => (
                  <div key={m.id} className={cn("flex gap-3", m.role === "user" ? "flex-row-reverse" : "")}>
                    <div className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg",
                        m.role === "user" ? "bg-zinc-800" : "bg-orange-600"
                    )}>
                        {m.role === "user" ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
                    </div>
                    <div className={cn(
                        "p-4 rounded-2xl border text-sm max-w-[85%] leading-relaxed shadow-sm",
                        m.role === "user" 
                            ? "bg-zinc-800 border-white/5 text-white rounded-tr-none" 
                            : "bg-zinc-900 border-white/5 text-zinc-100 rounded-tl-none"
                    )}>
                        <div className="prose prose-invert prose-sm prose-orange">
                            {m.parts?.map((part: any, i: number) => 
                              part.type === "text" ? (
                                <ReactMarkdown key={i}>{part.text}</ReactMarkdown>
                              ) : null
                            )}
                            {/* Fallback untuk content jika parts tidak ada */}
                            {!m.parts && <ReactMarkdown>{m.content}</ReactMarkdown>}
                        </div>
                    </div>
                  </div>
                ))}
                
                {messages.length === 0 && !isLoading && (
                   <div className="space-y-3 pt-2">
                      <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest px-1">Common Protocols</p>
                      {suggestions.map((s, i) => (
                         <button 
                           key={i}
                           onClick={() => handleSuggestionClick(s)}
                           className="w-full text-left p-4 rounded-2xl bg-zinc-900/50 border border-white/5 text-xs text-zinc-300 hover:bg-orange-600/10 hover:border-orange-500 transition-all font-medium group"
                         >
                            <span className="group-hover:text-orange-400 transition-colors">{s}</span>
                         </button>
                      ))}
                   </div>
                )}

                {isLoading && (
                   <div className="flex gap-2 p-4 bg-zinc-900/50 rounded-2xl w-fit border border-white/5 animate-pulse">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                   </div>
                )}

                {error && (
                   <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-center">
                      <p className="text-[10px] text-red-500 font-black uppercase tracking-widest">
                        Protocol Sync Failed: {error.message || error}
                      </p>
                   </div>
                )}
              </div>

              {/* Secure Input Area */}
              <form onSubmit={handleManualSubmit} className="p-4 bg-zinc-900 border-t border-white/5 flex gap-2">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask intelligence protocol..."
                  className="flex-1 bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-600"
                />
                <button 
                  ref={submitButtonRef}
                  type="submit" 
                  disabled={!input.trim() || isLoading}
                  className="w-12 h-12 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 rounded-xl flex items-center justify-center transition-all text-white shadow-lg shadow-orange-600/20"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
