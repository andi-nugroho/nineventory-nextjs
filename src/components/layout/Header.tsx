"use client";

import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { 
  Sun, 
  Moon, 
  ChevronDown, 
  LogOut,
  User as UserIcon,
  Bell
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const { data: session } = useSession();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  const user = session?.user;
  const isAdmin = user?.role === "ADMIN";

  return (
    <header className="h-20 flex items-center justify-between px-8 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 z-30 transition-all duration-300">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-black font-heading italic uppercase tracking-tighter text-gray-900 dark:text-white lg:block hidden">
            Central Protocol <span className="text-orange-600">Overview</span>
        </h1>
        <h1 className="text-xl font-black font-heading italic uppercase tracking-tighter text-orange-600 lg:hidden">NINEVENTORY</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-3 rounded-2xl text-gray-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-all relative group overflow-hidden border border-transparent hover:border-orange-200 dark:hover:border-orange-800"
        >
          <AnimatePresence mode="wait">
            {theme === "light" ? (
              <motion.div key="sun" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                <Sun className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div key="moon" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                <Moon className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* System Health / Notifications placeholder */}
        <button className="p-3 rounded-2xl text-gray-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-all border border-transparent hover:border-orange-200 dark:hover:border-orange-800 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-3 right-3 w-2 h-2 bg-orange-600 rounded-full border-2 border-white dark:border-gray-950" />
        </button>

        <div className="h-8 w-px bg-gray-100 dark:bg-gray-800 mx-2" />

        {/* User Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="flex flex-col text-right hidden md:block">
              <p className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tighter italic leading-none mb-1 group-hover:text-orange-600 transition-colors">
                {user?.name || "Operative"}
              </p>
              <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest px-2 py-0 border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-500">
                {isAdmin ? "Administrator" : "User Protocol"}
              </Badge>
            </div>
            <div className="h-12 w-12 rounded-[1rem] bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-lg font-black italic shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300">
              {user?.name ? user.name[0].toUpperCase() : "U"}
            </div>
            <ChevronDown className={cn(
                "w-4 h-4 text-gray-400 transition-transform duration-300",
                isUserMenuOpen && "rotate-180"
            )} />
          </button>

          <AnimatePresence>
            {isUserMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-64 bg-white dark:bg-gray-800 rounded-[1.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 py-3 z-50 overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-gray-50 dark:border-gray-700/50 mb-2">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1 italic">Active Identity</p>
                    <p className="text-sm font-black text-gray-900 dark:text-white truncate">{user?.email}</p>
                  </div>

                  <button className="w-full px-5 py-3 text-left text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 flex items-center gap-3 transition-colors group">
                    <UserIcon className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-colors" />
                    Security Settings
                  </button>

                  <div className="h-px bg-gray-50 dark:bg-gray-700/50 my-2" />
                  
                  <button 
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="w-full px-5 py-3 text-left text-sm font-black text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-3 transition-colors uppercase tracking-widest italic"
                  >
                    <LogOut className="w-4 h-4" />
                    Terminated Session
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
