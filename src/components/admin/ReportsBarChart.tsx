"use client";

import { motion } from "framer-motion";

interface BarChartProps {
  data: {
    label: string;
    value: number;
  }[];
}

export function DashboardBarChart({ data }: BarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div className="w-full h-full flex items-end justify-between gap-4 md:gap-8 px-2">
      {data.map((item, i) => (
        <div key={item.label} className="flex-1 flex flex-col items-center gap-4 group h-full justify-end">
          {/* Bar Wrapper */}
          <div className="w-full relative flex flex-col items-center justify-end h-full">
            {/* Value Tooltip (Desktop) */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="absolute -top-10 bg-gray-900 text-white text-[10px] font-black px-3 py-1.5 rounded-lg shadow-xl pointer-events-none z-20 whitespace-nowrap hidden md:block"
            >
              {item.value} LOANS
            </motion.div>
            
            {/* The Bar */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(item.value / maxValue) * 100}%` }}
              transition={{ duration: 1, delay: i * 0.1, ease: "circOut" }}
              className="w-full max-w-[40px] bg-gradient-to-t from-orange-600 via-orange-500 to-red-500 rounded-t-xl group-hover:to-orange-400 transition-all shadow-lg shadow-orange-500/10 relative overflow-hidden"
            >
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:4px_4px]" />
            </motion.div>
          </div>

          {/* Label */}
          <div className="text-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-orange-500 transition-colors">
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
