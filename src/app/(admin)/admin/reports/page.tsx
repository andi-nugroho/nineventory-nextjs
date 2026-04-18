import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  AlertTriangle, 
  PieChart as PieChartIcon, 
  Users,
  Activity,
  ArrowRight,
  Clock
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

export default async function ReportsPage() {
  const now = new Date();

  // 1. Low Stock Items (Matches PHP logic)
  const lowStockItems = await prisma.inventory.findMany({
    where: {
      stock: {
        lte: prisma.inventory.fields.lowStockThreshold
      }
    },
    take: 10,
    orderBy: { stock: 'asc' }
  });

  // 2. Overdue Loans (Matches PHP logic: approved AND dueDate < now)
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

  // 3. Top Borrowers (Group by User ID)
  // Since Prisma group by is a bit limited for nested includes, let's just fetch all loans and compute or use raw query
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

  // 4. Most Borrowed Items (Item ID via LoanDetail)
  // We'll use a raw query or a group by on LoanDetail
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

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900 dark:text-white">Reports & Analytics</h1>
        <p className="text-gray-500 font-medium">Deep dive into inventory intelligence and circulation metrics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Most Borrowed Items */}
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 p-8 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Demand Velocity (Most Borrowed)</h3>
              <TrendingUp className="w-5 h-5 text-orange-500" />
           </div>
           <div className="space-y-4">
              {borrowedItems.length === 0 ? (
                 <p className="text-gray-400 text-sm italic py-10 text-center">No borrowing data collected yet.</p>
              ) : borrowedItems.map((item, i) => (
                <div key={item.id} className="relative">
                   <div className="flex justify-between items-end mb-1">
                      <span className="text-[10px] font-black uppercase text-gray-500">{item.name}</span>
                      <span className="text-[10px] font-black text-orange-500">{item.totalBorrowed} Units</span>
                   </div>
                   <div className="h-4 bg-gray-50 dark:bg-gray-900 rounded-full overflow-hidden border border-gray-100 dark:border-gray-700">
                      <div 
                        className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000" 
                        style={{ width: `${((item.totalBorrowed || 0) / (borrowedItems[0].totalBorrowed || 1)) * 100}%` }}
                      />
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Critical Inventory (Low Stock) */}
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 p-8 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Critical Inventory</h3>
              <AlertTriangle className="w-5 h-5 text-red-500" />
           </div>
           <div className="space-y-4 h-[16rem] overflow-y-auto pr-2 custom-scrollbar">
              {lowStockItems.length === 0 ? (
                <p className="text-gray-400 text-sm italic py-10 text-center">Inventory levels balanced.</p>
              ) : lowStockItems.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-2xl transition-all hover:scale-[1.02]">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center font-black text-red-500 italic shadow-sm border border-red-50 dark:border-red-900/30">
                        {item.name[0]}
                      </div>
                      <div>
                        <div className="font-black text-gray-900 dark:text-white text-sm">{item.name}</div>
                        <div className="text-[10px] font-black text-red-400 uppercase tracking-widest">{item.category}</div>
                      </div>
                   </div>
                   <div className="text-right">
                      <div className="font-black text-red-600 italic leading-none">{item.stock}</div>
                      <div className="text-[8px] font-black text-red-400 uppercase tracking-widest">Units</div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* OVERDUE LOANS SECTION (New from PHP logic) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-red-50/20 dark:bg-red-900/5">
                <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-red-500" />
                    <h3 className="text-sm font-black font-heading uppercase tracking-widest text-red-600 italic">Overdue Allocation Protocol</h3>
                </div>
                <Badge className="bg-red-500 text-white font-black text-[9px] uppercase tracking-widest">{overdueLoans.length} BREACHED</Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50/50 dark:bg-gray-900/50">
                   <TableRow className="border-none">
                      <TableHead className="px-8 py-4 text-[10px] font-black uppercase text-gray-400">User</TableHead>
                      <TableHead className="px-8 py-4 text-[10px] font-black uppercase text-gray-400">Asset</TableHead>
                      <TableHead className="px-8 py-4 text-[10px] font-black uppercase text-gray-400">Breach Date</TableHead>
                   </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-50/50 dark:divide-gray-700/50">
                   {overdueLoans.length === 0 ? (
                     <TableRow>
                       <TableCell colSpan={3} className="px-8 py-10 text-center text-gray-400 italic font-medium">No protocol violations detected.</TableCell>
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
                        <TableCell className="px-8 py-5 font-black text-red-600 italic text-sm">
                            {loan.tanggalKembaliRencana ? formatDateTime(loan.tanggalKembaliRencana) : "N/A"}
                        </TableCell>
                     </TableRow>
                   ))}
                </TableBody>
              </Table>
            </div>
        </div>

        {/* Top Operatives */}
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Top Operatives</h3>
                <Users className="w-5 h-5 text-gray-400" />
            </div>
            <div className="p-6 space-y-6">
               {topBorrowers.map((user, idx) => (
                 <div key={user.username} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 flex items-center justify-center font-black text-gray-500 italic text-sm group-hover:border-orange-500 transition-colors">
                          {idx + 1}
                       </div>
                       <div>
                          <div className="font-black text-gray-900 dark:text-white text-sm italic">@{user.username}</div>
                          <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{user.name}</div>
                       </div>
                    </div>
                    <div className="text-right">
                       <div className="text-lg font-black italic text-orange-500 leading-none">{user._count.loans}</div>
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
