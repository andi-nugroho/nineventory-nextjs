"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function AppProgressBarProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const isMounted = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const finishLoading = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isMounted.current) {
        setProgress(100);
        setTimeout(() => {
          if (isMounted.current) {
            setLoading(false);
            setProgress(0);
          }
        }, 400);
    }
  }, []);

  const startLoading = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isMounted.current) {
        setLoading(true);
        setProgress(10);
    }

    timerRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return 90; // Stall at 90%
        return prev + (90 - prev) * 0.1; // Slow down as it approaches 90
      });
    }, 200);
  }, []);

  // Stop loading when pathname or params change
  useEffect(() => {
    finishLoading();
  }, [pathname, searchParams, finishLoading]);

  // Global click listener to detect internal navigation
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");

      if (anchor && anchor instanceof HTMLAnchorElement) {
        const href = anchor.getAttribute("href");
        const targetAttr = anchor.getAttribute("target");

        // Only trigger for internal links, ignoring hashes or external targets
        if (
          href && 
          href.startsWith("/") && 
          !href.includes("#") && 
          (!targetAttr || targetAttr === "_self")
        ) {
          startLoading();
        }
      }
    };

    window.addEventListener("click", handleAnchorClick);
    return () => window.removeEventListener("click", handleAnchorClick);
  }, [startLoading]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            exit={{ opacity: 0 }}
            transition={{ 
                type: "spring", 
                stiffness: 100, 
                damping: 20,
                scaleX: { duration: 0.3 }
            }}
            className="fixed top-0 left-0 right-0 h-1 bg-[#FF6626] origin-left z-[99999] shadow-[0_0_10px_#FF6626]"
          />
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
