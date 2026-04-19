"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  Package, 
  Trash2, 
  Plus, 
  Minus, 
  Send, 
  AlertCircle,
  Clock,
  Box,
  ChevronRight,
  ArrowLeft
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  image?: string;
}

interface CartItem extends InventoryItem {
  requestedQty: number;
}

export function LoanRequestForm({ initialItems }: { initialItems: InventoryItem[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Handle initial item from URL param
  useEffect(() => {
    const itemId = searchParams.get("item_id");
    if (itemId) {
      const item = initialItems.find(i => i.id === itemId);
      if (item && !cart.find(c => c.id === itemId)) {
        setCart([...cart, { ...item, requestedQty: 1 }]);
      }
    }
  }, [searchParams, initialItems]);

  const addToCart = (item: InventoryItem) => {
    if (item.stock <= 0) return;
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      if (existing.requestedQty < item.stock) {
        setCart(cart.map(c => c.id === item.id ? { ...c, requestedQty: c.requestedQty + 1 } : c));
      }
    } else {
      setCart([...cart, { ...item, requestedQty: 1 }]);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(c => c.id !== id));
  };

  const updateQty = (id: string, delta: number) => {
    setCart(cart.map(c => {
      if (c.id === id) {
        const newQty = Math.max(1, Math.min(c.stock, c.requestedQty + delta));
        return { ...c, requestedQty: newQty };
      }
      return c;
    }));
  };

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit initiated", cart);
    if (cart.length === 0) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/loans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(c => ({ inventoryId: c.id, quantity: c.requestedQty })),
          notes,
        }),
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Failed to submit protocol");
      }

      console.log("Submit success", response);
      router.push("/loans");
      router.refresh();
    } catch (err: any) {
      console.error("Submit error", err);
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Selection Area */}
      <div className="lg:col-span-12 xl:col-span-8 space-y-8">
        <div className="flex items-center justify-between">
            <div className="space-y-1">
                <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 ">Available Equipment</h3>
                <p className="text-xs text-gray-500 font-medium">Select items from the catalog to include in your request.</p>
            </div>
            <Link href="/inventory" className="text-orange-600 font-black text-[10px] uppercase tracking-widest  flex items-center gap-1 hover:underline">
                View All Equipment <ChevronRight className="w-3 h-3" />
            </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {initialItems.filter(item => item.stock > 0).map((item) => (
            <div key={item.id} className="group p-5 bg-white dark:bg-neutral-950 rounded-3xl border border-gray-100 dark:border-white/5 hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/5 transition-all flex items-center gap-4">
              <div className="h-16 w-16 bg-gray-50 dark:bg-black rounded-2xl flex items-center justify-center flex-shrink-0 text-gray-300">
                <Box className="w-8 h-8" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-0.5">{item.category}</p>
                <h4 className="text-sm font-black text-gray-900 dark:text-white truncate ">{item.name}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{item.stock} Units Available</p>
              </div>
              <Button 
                onClick={() => addToCart(item)}
                disabled={cart.some(c => c.id === item.id)}
                size="sm" 
                className={cn(
                    "rounded-xl h-10 w-10 p-0 shadow-lg transition-all",
                    cart.some(c => c.id === item.id) 
                        ? "bg-green-500 hover:bg-green-500 text-white" 
                        : "bg-gray-900 hover:bg-orange-600 text-white"
                )}
              >
                {cart.some(c => c.id === item.id) ? <Send className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Area */}
      <div className="lg:col-span-12 xl:col-span-4 sticky top-24">
        <form onSubmit={handleSubmit} className="bg-zinc-900 rounded-[2.5rem] border border-zinc-500/20 shadow-3xl overflow-hidden flex flex-col">
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-black font-heading uppercase tracking-[0.2em] text-orange-500 ">Loan Summary</h3>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Review Items & Details</p>
                </div>
                <div className="h-10 w-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/20">
                    <Clock className="w-5 h-5 text-orange-500" />
                </div>
            </div>

            <div className="p-8 space-y-6">
                <div className="space-y-4 max-h-[300px] overflow-y-auto scrollbar-hide">
                    {cart.length === 0 ? (
                        <div className="py-10 text-center space-y-3">
                            <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center mx-auto opacity-20">
                                <Package className="w-6 h-6 text-zinc-400" />
                            </div>
                            <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ">Manifest Empty</p>
                        </div>
                    ) : (
                        <AnimatePresence initial={false}>
                            {cart.map((item) => (
                                <motion.div 
                                    key={item.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="flex items-center gap-4 bg-zinc-800/40 p-4 rounded-2xl border border-white/5"
                                >
                                    <div className="flex-1 min-w-0">
                                        <h5 className="text-xs font-black text-white truncate  uppercase tracking-tighter">{item.name}</h5>
                                        <p className="text-[10px] font-bold text-zinc-500">Stock: {item.stock}</p>
                                    </div>
                                    <div className="flex items-center bg-zinc-900 rounded-xl border border-white/5 p-1">
                                        <button 
                                            type="button"
                                            onClick={() => updateQty(item.id, -1)}
                                            className="p-1 text-zinc-500 hover:text-white transition-colors"
                                        >
                                            <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="w-6 text-center text-xs font-black text-orange-500">{item.requestedQty}</span>
                                        <button 
                                            type="button"
                                            onClick={() => updateQty(item.id, 1)}
                                            className="p-1 text-zinc-500 hover:text-white transition-colors"
                                        >
                                            <Plus className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <button 
                                        type="button"
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest  flex items-center gap-2">
                            <Info className="w-3 h-3" /> Loan Purpose / Notes
                        </label>
                        <textarea 
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="State the reason for requesting this equipment..."
                            className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all min-h-[100px] resize-none"
                        />
                    </div>
                </div>

                {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex gap-3 items-center">
                        <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <p className="text-[10px] font-black text-red-500 uppercase tracking-tight">{error}</p>
                    </div>
                )}

                <Button 
                    type="submit"
                    disabled={cart.length === 0 || isSubmitting}
                    className="w-full h-16 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 disabled:bg-zinc-800 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-xs  gap-3 shadow-2xl shadow-orange-500/20 transition-all group"
                >
                    {isSubmitting ? (
                        <div className="flex gap-1.5">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                        </div>
                    ) : (
                        <>Submit Loan Request <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                    )}
                </Button>

                <p className="text-[9px] text-zinc-600 text-center font-bold uppercase tracking-[0.2em]">Processed by NINEVENTORY System</p>
            </div>
        </form>
      </div>
    </div>
  );
}

function Info({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
    )
}
