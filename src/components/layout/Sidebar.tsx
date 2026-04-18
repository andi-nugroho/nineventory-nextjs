"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Search,
  PlusCircle,
  History,
  Package, 
  Users, 
  CheckSquare,
  Activity,
  PieChart,
  Database,
  LogOut,
  X,
  Menu
} from "lucide-react";
import { signOut } from "next-auth/react";

export function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAdmin = role === "ADMIN";

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/inventory", label: "Browse Inventory", icon: Search },
    ...(isAdmin ? [] : [
      { href: "/loans/new", label: "New Request", icon: PlusCircle },
      { href: "/loans", label: "History", icon: History },
    ]),
    ...(isAdmin ? [
      { divider: true },
      { href: "/admin/inventory", label: "Asset Management", icon: Package },
      { href: "/admin/employees", label: "Operative Registry", icon: Users },
      { href: "/admin/loans", label: "Allocation Protocol", icon: CheckSquare },
      { href: "/admin/activity", label: "Activity Logs", icon: Activity },
      { href: "/admin/reports", label: "Intelligence", icon: PieChart },
      { href: "/admin/backup", label: "Infrastructure", icon: Database },
    ] : []),
  ];

  return (
    <>
      {/* Mobile Trigger */}
      <div className="md:hidden h-16 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-700 w-full flex items-center justify-between px-4 fixed top-0 z-50">
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo" width={32} height={32} className="w-8 h-8 rounded-lg flex-shrink-0" />
          <span className="font-bold text-lg text-neutral-700 dark:text-neutral-200">NINEVENTORY</span>
        </div>
        <button onClick={() => setMobileOpen(true)} className="text-neutral-500">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-[110] w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-700 p-4 md:hidden"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Image src="/logo.svg" alt="Logo" width={32} height={32} className="w-8 h-8 rounded-lg" />
                    <span className="font-bold text-lg text-neutral-700 dark:text-neutral-200">NINEVENTORY</span>
                  </div>
                  <button onClick={() => setMobileOpen(false)} className="text-neutral-500">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <nav className="flex-1 space-y-1">
                  {links.map((link, i) => {
                    if (link.divider) {
                        return <div key={`div-${i}`} className="h-px bg-neutral-200 dark:bg-neutral-700 my-1 mx-2" />;
                    }
                    const Icon = link.icon as any;
                    return (
                      <Link
                        key={link.href}
                        href={link.href!}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center gap-3 p-2 rounded-lg transition-colors",
                          pathname === link.href ? "bg-neutral-100 dark:bg-neutral-800" : "hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        )}
                      >
                        <Icon className="w-5 h-5 text-neutral-700 dark:text-neutral-200" />
                        <span className="text-neutral-700 dark:text-neutral-200 text-sm font-medium">{link.label}</span>
                      </Link>
                    )
                  })}
                </nav>
                <div className="mt-auto pt-3 border-t border-neutral-200 dark:border-neutral-700">
                  <button 
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex w-full items-center gap-3 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside 
        className="hidden md:flex flex-col bg-neutral-100 dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 h-screen sticky top-0 flex-shrink-0 transition-all duration-300 ease-in-out relative z-40 overflow-hidden"
        style={{ width: isOpen ? 280 : 68 }}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <div className="flex flex-col h-full p-3 overflow-hidden">
          <div className="flex items-center gap-3 h-10 mb-6 flex-shrink-0 relative z-20 px-1">
            <Image src="/logo.svg" alt="Logo" width={32} height={32} className="w-8 h-8 rounded-lg flex-shrink-0" />
            <AnimatePresence>
              {isOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="font-semibold text-neutral-800 dark:text-neutral-100 whitespace-nowrap text-base tracking-tight"
                >
                  NINEVENTORY
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <nav className="flex-1 flex flex-col gap-1 overflow-hidden">
            {links.map((link, i) => {
              if (link.divider) {
                return <div key={`div-d-${i}`} className="h-px bg-neutral-200 dark:bg-neutral-700 my-2 mx-1" />;
              }
              const Icon = link.icon as any;
              return (
                <Link
                  key={link.href}
                  href={link.href!}
                  className={cn(
                    "flex items-center gap-3 group/sidebar p-2 rounded-lg transition-colors whitespace-nowrap overflow-hidden",
                    pathname === link.href ? "bg-neutral-200 dark:bg-neutral-700" : "hover:bg-neutral-200 dark:hover:bg-neutral-700/50"
                  )}
                >
                  <Icon className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
                  <motion.span 
                    animate={{ opacity: isOpen ? 1 : 0 }}
                    className="text-neutral-700 dark:text-neutral-200 text-sm font-medium group-hover/sidebar:translate-x-1 transition duration-150"
                  >
                    {link.label}
                  </motion.span>
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
