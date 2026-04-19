"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function ReturnButton({ loanId }: { loanId: string }) {
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const handleReturn = async () => {
    setLoading(true);
    setShowConfirm(false);
    try {
      const res = await fetch(`/api/loans/${loanId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "RETURNED" }),
      });

      if (!res.ok) throw new Error("Equipment return failed");
      
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button 
        onClick={() => setShowConfirm(true)}
        disabled={loading}
        variant="outline" 
        size="sm" 
        className="rounded-xl font-black text-[9px] uppercase tracking-widest border-orange-200 text-orange-600 hover:bg-orange-600 hover:text-white transition-all gap-2"
      >
        {loading ? (
          <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          <RotateCcw className="w-3 h-3" />
        )}
        Return Equipment
      </Button>

      {/* Custom Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirm(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-neutral-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-white/5"
            >
               <div className="p-8 space-y-6">
                  <div className="flex justify-between items-start">
                     <div className="w-14 h-14 bg-orange-50 dark:bg-orange-950/30 rounded-2xl flex items-center justify-center text-orange-600">
                        <AlertTriangle className="w-7 h-7" />
                     </div>
                     <button 
                        onClick={() => setShowConfirm(false)}
                        className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                     >
                        <X className="w-5 h-5" />
                     </button>
                  </div>

                  <div className="space-y-2">
                     <h3 className="text-2xl font-black font-heading tracking-tight text-gray-900 dark:text-white uppercase transition-colors">Confirm Return</h3>
                     <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                        Are you sure you want to return this equipment? This action will update the system and mark the loan as completed.
                     </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                     <Button 
                        onClick={handleReturn}
                        className="flex-1 h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-orange-500/20"
                     >
                        Yes, Return Now
                     </Button>
                     <Button 
                        onClick={() => setShowConfirm(false)}
                        variant="ghost"
                        className="flex-1 h-14 rounded-2xl font-bold text-gray-500 hover:text-gray-900"
                     >
                        Cancel
                     </Button>
                  </div>
               </div>
               
               {/* Pattern overlay */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
