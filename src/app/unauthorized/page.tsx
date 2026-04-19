"use client";

import { motion } from "framer-motion";
import { ShieldAlert, ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 overflow-hidden relative">
      {/* Background Decorative Elements - Light Theme */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-50 rounded-full blur-[120px] opacity-60" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-orange-50 rounded-full blur-[120px] opacity-60" />

      <div className="max-w-md w-full relative z-10 text-center space-y-10">
        <motion.div
          animate={{ 
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="relative inline-block"
        >
          <div className="w-24 h-24 bg-orange-600 rounded-[2rem] flex items-center justify-center border border-orange-500 shadow-[0_20px_50px_rgba(249,115,22,0.3)]">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-1 -right-1 w-9 h-9 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center shadow-lg"
          >
            <ShieldAlert className="w-5 h-5 text-orange-500" />
          </motion.div>
        </motion.div>

        <div className="space-y-4">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-black text-gray-900 tracking-tight uppercase"
          >
            Access <span className="text-red-600">Denied</span>
          </motion.h1>
          
          <div className="flex items-center justify-center gap-3 py-2">
            <div className="h-px w-8 bg-gray-100" />
            <span className="text-[10px] font-black text-red-500/80 uppercase tracking-[0.5em] antialiased">Restricted Sector</span>
            <div className="h-px w-8 bg-gray-100" />
          </div>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 font-medium leading-relaxed px-4 text-[15px]"
          >
            Security protocol alpha has identified an unauthorized routing attempt. 
            Access to administrative infrastructure is strictly limited to authorized personnel.
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-4 pt-4"
        >
          <Link 
            href="/dashboard" 
            className={cn(
              "h-15 flex items-center justify-center bg-gray-900 text-white hover:bg-black rounded-2xl font-bold transition-all shadow-xl shadow-gray-200 group py-4 px-8"
            )}
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Terminate & Return
          </Link>
          <div className="space-y-1">
             <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest leading-none">NINEVENTORY SECURITY INTERFACE</p>
             <p className="text-[8px] text-gray-400 font-bold tracking-tight uppercase">ENCRYPTED TERMINAL v4.0.2</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
