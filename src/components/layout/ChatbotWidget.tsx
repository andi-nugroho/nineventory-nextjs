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
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const chat = useChat({ api: "/api/chat" } as any) as any;
  const { messages = [], sendMessage, isLoading } = chat;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const currentInput = input;
    setInput("");
    try {
        await sendMessage({ text: currentInput });
    } catch (err) {
        console.error("Chat error:", err);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const suggestions = [
    "📦 Bagaimana cara meminjam barang?",
    "🔍 Apa saja barang yang tersedia?",
    "↩️ Bagaimana cara mengembalikan barang?",
    "⏱️ Berapa lama durasi peminjaman?"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 transform shadow-2xl overflow-hidden",
          isOpen ? "rotate-90" : "rotate-0",
          "bg-gradient-to-br from-orange-500 to-red-600 border-2 border-white/20"
        )}
        style={{ 
            boxShadow: "0 0 20px rgba(255,102,38,0.7), 0 0 40px rgba(239,68,68,0.5)"
        }}
      >
        <div className="absolute inset-0 bg-white/20 opacity-30 animate-pulse" />
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div key="x" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <X className="w-8 h-8 text-white" />
              </motion.div>
            ) : (
              <motion.div key="spark" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-[400px] sm:w-[500px] origin-bottom-right"
          >
            <div className="flex flex-col rounded-3xl bg-zinc-900 border border-zinc-500/30 shadow-2xl backdrop-blur-3xl overflow-hidden">
              {/* Header */}
              <div className="px-6 pt-6 pb-4 flex items-center justify-between bg-zinc-800/50 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">A.I. Operative</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="px-2 py-1 text-[10px] font-black bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-lg">NINEVENTORY</span>
                    <button onClick={() => setIsOpen(false)} className="hover:bg-zinc-700 p-1.5 rounded-lg transition-colors">
                        <ChevronDown className="w-4 h-4 text-zinc-400" />
                    </button>
                </div>
              </div>

              {/* Messages Area */}
              <div 
                ref={scrollRef}
                className="p-6 h-[400px] overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent bg-zinc-900/50"
              >
                {/* Welcome Message */}
                <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div className="bg-zinc-800/80 p-4 rounded-2xl rounded-tl-none border border-white/5 shadow-lg max-w-[85%]">
                        <p className="text-sm text-zinc-100 leading-relaxed">
                            Halo! Saya asisten intelijen NINEVENTORY. Bagaimana saya bisa membantu manajemen aset Anda hari ini? ⚡
                        </p>
                    </div>
                </div>

                {messages.length === 0 && (
                  <div className="space-y-3 pt-4">
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2">Common Protocols</p>
                    <div className="grid grid-cols-1 gap-2">
                        {suggestions.map((s, i) => (
                           <button 
                             key={i}
                             onClick={() => {
                                setInput(s);
                             }}
                             className="text-left p-3 rounded-xl bg-zinc-800/40 border border-white/5 text-xs text-zinc-300 hover:bg-zinc-800 hover:border-orange-500/50 transition-all font-medium"
                           >
                             {s}
                           </button>
                        ))}
                    </div>
                  </div>
                )}

                {messages.map((m: any) => (
                  <div 
                    key={m.id} 
                    className={cn(
                        "flex gap-3",
                        m.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {m.role !== "user" && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0">
                            <Bot className="w-5 h-5 text-white" />
                        </div>
                    )}
                    <div className={cn(
                        "p-4 rounded-2xl border shadow-lg max-w-[85%] text-sm leading-relaxed",
                        m.role === "user" 
                            ? "bg-orange-600 border-orange-500 text-white rounded-tr-none" 
                            : "bg-zinc-800/80 border-white/5 text-zinc-100 rounded-tl-none"
                    )}>
                        <div className="prose prose-invert prose-sm">
                            {m.parts?.map((part: any, i: number) => 
                                part.type === "text" ? (
                                    <ReactMarkdown key={i}>{part.text}</ReactMarkdown>
                                ) : null
                            )}
                        </div>
                    </div>
                    {m.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0">
                            <User className="w-5 h-5 text-white" />
                        </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                   <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0">
                            <Bot className="w-5 h-5 text-white" />
                        </div>
                        <div className="bg-zinc-800/80 p-4 rounded-2xl rounded-tl-none border border-white/5">
                            <div className="flex gap-1.5">
                                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" />
                            </div>
                        </div>
                   </div>
                )}
              </div>

              {/* Input Area */}
              <form 
                onSubmit={handleSubmit}
                className="p-4 bg-zinc-800/80 border-t border-white/5 flex gap-3 items-center"
              >
                <input 
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Tanya apapun tentang inventaris..."
                  className="flex-1 bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-11 h-11 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all text-white shadow-lg"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
