import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  AlertTriangle, 
  Users,
  Activity,
  ArrowRight,
  Clock,
  BarChart3
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DashboardBarChart } from "../../../../components/admin/ReportsBarChart";

export default async function ReportsPage() {
  const now = new Date();

  // 1. Low Stock Items (Office Equipment System context)
  const lowStockItems = await prisma.inventory.findMany({
    where: {
      stock: {
        lte: 5 // Default threshold for simplified office context
      }
    },
    take: 10,
    orderBy: { stock: 'asc' }
  });

  // 2. Overdue Loans
  const overdueLoans = await prisma.loan.findMany({
    where: {
      status: "APPROVED",
      tanggalKembaliRencana: {
        lt: now
      }
    },
    include: {
      user: true,
      loanDetails: {
        include: {
          inventory: true
        }
      }
    },
    orderBy: { tanggalKembaliRencana: 'asc' }
  });

  // 3. Top Borrowers
  const topBorrowers = await prisma.user.findMany({
    select: {
      name: true,
      username: true,
      _count: {
        select: { loans: true }
      }
    },
    orderBy: {
      loans: {
        _count: 'desc'
      }
    },
    take: 5
  });

  // 4. Most Borrowed Items
  const mostBorrowed = await prisma.loanDetail.groupBy({
    by: ['inventoryId'],
    _sum: {
      quantity: true
    },
    orderBy: {
      _sum: {
        quantity: 'desc'
      }
    },
    take: 5
  });

  const borrowedItems = await Promise.all(
    mostBorrowed.map(async (mb) => {
      const inv = await prisma.inventory.findUnique({ where: { id: mb.inventoryId } });
      return { ...inv, totalBorrowed: mb._sum.quantity };
    })
  );

  // 5. Monthly Loan Data for Bar Chart
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0,0,0,0);

  const loansDistribution = await prisma.loan.findMany({
    where: { createdAt: { gte: sixMonthsAgo } },
    select: { createdAt: true }
  });

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyData = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    const month = d.getMonth();
    const year = d.getFullYear();
    const count = loansDistribution.filter(l => {
      const ld = new Date(l.createdAt);
      return ld.getMonth() === month && ld.getFullYear() === year;
    }).length;

    return {
      label: monthNames[month],
      value: count
    };
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight text-gray-900 dark:text-white uppercase transition-colors">Reports & Analytics</h1>
        <p className="text-gray-500 font-medium">Deep dive into equipment circulation metrics and usage telemetry.</p>
      </div>

      {/* Bar Chart Section */}
      <div className="bg-white dark:bg-neutral-950 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-2xl shadow-gray-200/50 p-8 space-y-8">
        <div className="flex items-center justify-between">
           <div className="space-y-1">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400">Loan Frequency Over Time</h3>
              <p className="text-xs text-gray-400 font-medium">Monthly distribution of office equipment allocation.</p>
           </div>
           <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/30 text-orange-500">
             <BarChart3 className="w-5 h-5" />
           </div>
        </div>
        
        <div className="h-[300px] w-full pt-4">
           <DashboardBarChart data={monthlyData} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Most Borrowed Items */}
        <div className="bg-white dark:bg-neutral-950 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-2xl shadow-gray-200/50 p-8 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 ">Equipment Utilization (Top Items)</h3>
              <TrendingUp className="w-5 h-5 text-orange-500" />
           </div>
           <div className="space-y-4">
              {borrowedItems.length === 0 ? (
                 <p className="text-gray-400 text-sm py-10 text-center">No borrowing data collected yet.</p>
              ) : borrowedItems.map((item, i) => (
                <div key={item.id} className="relative">
                   <div className="flex justify-between items-end mb-1">
                      <span className="text-[10px] font-black uppercase text-gray-500">{item.name}</span>
                      <span className="text-[10px] font-black text-orange-500">{item.totalBorrowed} Units</span>
                   </div>
                   <div className="h-4 bg-gray-50 dark:bg-black rounded-full overflow-hidden border border-gray-100 dark:border-white/5">
                      <div 
                        className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000" 
                        style={{ width: `${((item.totalBorrowed || 0) / (borrowedItems[0].totalBorrowed || 1)) * 100}%` }}
                      />
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Critical Stock */}
        <div className="bg-white dark:bg-neutral-950 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-2xl shadow-gray-200/50 p-8 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 ">Low Stock Alert</h3>
              <AlertTriangle className="w-5 h-5 text-red-500" />
           </div>
           <div className="space-y-4 h-[16rem] overflow-y-auto pr-2 custom-scrollbar">
              {lowStockItems.length === 0 ? (
                <p className="text-gray-400 text-sm py-10 text-center">Stock levels optimal.</p>
              ) : lowStockItems.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-2xl transition-all hover:scale-[1.02]">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-950 flex items-center justify-center font-black text-red-500 shadow-sm border border-red-50 dark:border-red-900/30">
                        {item.name[0]}
                      </div>
                      <div>
                        <div className="font-black text-gray-900 dark:text-white text-sm">{item.name}</div>
                        <div className="text-[10px] font-black text-red-400 uppercase tracking-widest">{item.category}</div>
                      </div>
                   </div>
                   <div className="text-right">
                      <div className="font-black text-red-600 leading-none">{item.stock}</div>
                      <div className="text-[8px] font-black text-red-400 uppercase tracking-widest">Units</div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* OVERDUE LOANS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-neutral-950 rounded-[2.5rem] border border-gray-100 dark:border-white/5 overflow-hidden shadow-2xl shadow-gray-200/50">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-red-50/20 dark:bg-red-900/5">
                <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-red-500" />
                    <h3 className="text-sm font-black font-heading uppercase tracking-widest text-red-600 ">Overdue Loan Registry</h3>
                </div>
                <Badge className="bg-red-500 text-white font-black text-[9px] uppercase tracking-widest">{overdueLoans.length} OVERDUE</Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50/50 dark:bg-black/50">
                   <TableRow className="border-none">
                      <TableHead className="px-8 py-4 text-[10px] font-black uppercase text-gray-400">Staff Member</TableHead>
                      <TableHead className="px-8 py-4 text-[10px] font-black uppercase text-gray-400">Equipment</TableHead>
                      <TableHead className="px-8 py-4 text-[10px] font-black uppercase text-gray-400">Return Deadline</TableHead>
                   </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-50/50 dark:divide-gray-700/50">
                   {overdueLoans.length === 0 ? (
                     <TableRow>
                       <TableCell colSpan={3} className="px-8 py-10 text-center text-gray-400 font-medium">No overdue loans detected.</TableCell>
                     </TableRow>
                   ) : overdueLoans.map(loan => (
                     <TableRow key={loan.id} className="hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-colors group">
                        <TableCell className="px-8 py-5">
                            <div className="font-black text-gray-900 dark:text-white text-sm">@{loan.user.username}</div>
                            <div className="text-[10px] text-gray-400 uppercase font-bold">{loan.user.name}</div>
                        </TableCell>
                        <TableCell className="px-8 py-5">
                            <div className="text-xs font-bold text-gray-600 dark:text-gray-400">
                                {loan.loanDetails.map(d => `${d.inventory.name} (x${d.quantity})`).join(", ")}
                            </div>
                        </TableCell>
                        <TableCell className="px-8 py-5 font-black text-red-600 text-sm">
                            {loan.tanggalKembaliRencana ? formatDateTime(loan.tanggalKembaliRencana) : "N/A"}
                        </TableCell>
                     </TableRow>
                   ))}
                </TableBody>
              </Table>
            </div>
        </div>

        {/* Top Staff Borrowers */}
        <div className="bg-white dark:bg-neutral-950 rounded-[2.5rem] border border-gray-100 dark:border-white/5 overflow-hidden shadow-2xl shadow-gray-200/50">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
                <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 ">Top Borrowers</h3>
                <Users className="w-5 h-5 text-gray-400" />
            </div>
            <div className="p-6 space-y-6">
               {topBorrowers.map((user, idx) => (
                 <div key={user.username} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-black border border-gray-100 dark:border-white/5 flex items-center justify-center font-black text-gray-500 text-sm group-hover:border-orange-500 transition-colors">
                          {idx + 1}
                       </div>
                       <div>
                          <div className="font-black text-gray-900 dark:text-white text-sm ">@{user.username}</div>
                          <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{user.name}</div>
                       </div>
                    </div>
                    <div className="text-right">
                       <div className="text-lg font-black text-orange-500 leading-none">{user._count.loans}</div>
                       <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Loans</div>
                    </div>
                 </div>
               ))}
            </div>
        </div>
      </div>
    </div>
  );
}
