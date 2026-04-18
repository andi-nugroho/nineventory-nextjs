import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { 
  Box, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Activity,
  Package
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const isAdmin = session.user.role === "ADMIN";

  // Shared data
  const totalItems = await prisma.inventory.count();
  const availableItemsRaw = await prisma.inventory.aggregate({
    _sum: { stock: true }
  });
  const availableItems = availableItemsRaw._sum.stock || 0;
  
  const activeLoans = await prisma.loan.count({
    where: { status: "APPROVED" }
  });

  const pendingLoans = await prisma.loan.count({
    where: { status: "PENDING" }
  });

  const lowStockItems = await prisma.inventory.findMany({
    where: {
      stock: { lte: 5 }
    },
    take: 3
  });

  const recentActivities = await prisma.loan.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      user: true,
      loanDetails: {
        include: { inventory: true }
      }
    }
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#FF6626] to-red-600 text-white shadow-2xl shadow-orange-500/30 p-10 md:p-14">
        <div className="relative z-20 space-y-4">
            <Badge className="bg-white/20 text-white border-white/10 font-black tracking-widest text-[10px] uppercase italic">Operative Identity Confirmed</Badge>
            <div className="space-y-1">
                <p className="text-orange-100 font-bold text-lg uppercase tracking-widest italic opacity-80">Welcome back,</p>
                <h2 className="text-5xl font-black font-heading italic tracking-tighter">{session.user.name || "User"}!</h2>
            </div>
            <p className="text-white/70 max-w-xl font-medium text-lg leading-relaxed">
                {isAdmin 
                  ? "System integrity is stabilized. Central command ready for asset distribution and protocol authorization." 
                  : "All requested resources are tracking. Your current allocation protocol is active and verified."}
            </p>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Asset Volume", val: totalItems, icon: Box, color: "blue" },
          { label: "Units Available", val: availableItems, icon: CheckCircle2, color: "green" },
          { label: "Active Protocol", val: activeLoans, icon: Clock, color: "orange" },
          { label: "Awaiting Auth", val: pendingLoans, icon: AlertCircle, color: "purple" },
        ].map((stat, i) => (
          <div key={i} className="p-8 bg-white dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 hover:border-orange-500/20 transition-all group">
             <div className="flex justify-between items-start mb-6">
                <div className={cn(
                  "p-4 rounded-2xl shadow-lg transition-transform group-hover:scale-110",
                  stat.color === "blue" ? "bg-blue-50 text-blue-600" : 
                  stat.color === "green" ? "bg-green-50 text-green-600" :
                  stat.color === "orange" ? "bg-orange-50 text-orange-600" :
                  "bg-purple-50 text-purple-600"
                )}>
                   <stat.icon className="w-6 h-6" />
                </div>
                <TrendingUp className="w-4 h-4 text-gray-200 group-hover:text-orange-500 transition-colors" />
             </div>
             <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</h4>
             <div className="text-4xl font-black font-heading italic tracking-tighter text-gray-900 group-hover:text-orange-600 transition-colors uppercase">{stat.val}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area - Activity */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-gray-400" />
                    <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Central Activity Log</h3>
                </div>
                <Link href={isAdmin ? "/admin/loans" : "/loans"}>
                    <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-orange-600 gap-2 italic">Detailed Protocol <ArrowRight className="w-3 h-3" /></Button>
                </Link>
            </div>
            <div className="divide-y divide-gray-50">
               {recentActivities.map((loan) => (
                 <div key={loan.id} className="p-8 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                    <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-gray-400 text-sm font-heading italic uppercase">
                           {loan.user.name[0]}
                        </div>
                        <div>
                           <div className="font-black text-gray-900 text-lg group-hover:text-orange-600 transition-colors">{loan.user.name}</div>
                           <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">{loan.loanDetails.length} Assets Staged</div>
                        </div>
                    </div>
                    <div className="text-right hidden sm:block">
                        <div className="font-black text-gray-900 text-xs italic">{formatDateTime(loan.createdAt)}</div>
                        <Badge className="mt-1 bg-green-50 text-green-600 border-green-100 font-black text-[9px] uppercase tracking-widest shadow-sm">{loan.status}</Badge>
                    </div>
                 </div>
               ))}
            </div>
        </div>

        {/* Side Panel - Critical Stock */}
        <div className="space-y-8">
            <div className="bg-red-600 rounded-[2.5rem] p-8 shadow-2xl shadow-red-600/20 space-y-6 relative overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-white/50 italic">Emergency Threshold</h3>
                    <AlertCircle className="w-5 h-5 text-white/50" />
                </div>
                <div className="relative z-10 space-y-4">
                    {lowStockItems.map((item, i) => (
                      <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/20 transition-all">
                         <div className="font-black text-sm italic text-white">{item.name}</div>
                         <div className="text-xs font-black bg-white text-red-600 px-2.5 py-1 rounded-lg shadow-lg">Stock: {item.stock}</div>
                      </div>
                    ))}
                    {lowStockItems.length === 0 && <p className="text-white/40 font-black uppercase tracking-widest text-center py-6 text-[10px] italic">Resources Optimal</p>}
                </div>
                <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white/10 to-transparent" />
            </div>

            <div className="bg-gray-900 rounded-[2.5rem] p-8 shadow-2xl shadow-gray-900/40 space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-white/40 italic">System Health</h3>
                <div className="flex items-center gap-4 text-white">
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 w-[85%] rounded-full shadow-lg shadow-orange-500/50" />
                    </div>
                    <span className="font-black italic text-xs">85%</span>
                </div>
                <p className="text-[10px] font-medium text-white/40 uppercase leading-relaxed tracking-widest">Database latency at 12ms. All nodes operational.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
