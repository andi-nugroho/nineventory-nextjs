import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  AlertTriangle, 
  PieChart as PieChartIcon, 
  Users,
  Activity,
  ArrowRight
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

export default async function ReportsPage() {
  const lowStockItems = await prisma.inventory.findMany({
    where: {
      stock: {
        lte: prisma.inventory.fields.lowStockThreshold
      }
    },
    take: 5,
    orderBy: { stock: 'asc' }
  });

  const recentTransactions = await prisma.loan.findMany({
    include: {
      user: true,
      loanDetails: {
        include: {
          inventory: true
        }
      }
    },
    take: 5,
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-500 font-medium">Deep dive into inventory intelligence and circulation metrics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Most Borrowed - Placeholder for UI */}
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 p-8 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Demand Velocity</h3>
              <TrendingUp className="w-5 h-5 text-orange-500" />
           </div>
           <div className="h-64 flex flex-col justify-end gap-3 px-4">
              {[80, 65, 45, 90, 30].map((h, i) => (
                <div key={i} className="group relative">
                  <div className="absolute -top-6 left-0 text-[10px] font-black text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">Asset #{i+1}</div>
                  <div className="h-8 bg-gray-50 rounded-full overflow-hidden border border-gray-100 w-full">
                    <div 
                      className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000" 
                      style={{ width: `${h}%` }}
                    />
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 p-8 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Critical Inventory</h3>
              <AlertTriangle className="w-5 h-5 text-red-500" />
           </div>
           <div className="space-y-4">
              {lowStockItems.length === 0 ? (
                <p className="text-gray-400 text-sm italic py-10 text-center">No critical stock levels detected.</p>
              ) : lowStockItems.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-red-50 border border-red-100 rounded-2xl">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-black text-red-500 italic shadow-sm">
                        {item.name[0]}
                      </div>
                      <div>
                        <div className="font-black text-gray-900 text-sm">{item.name}</div>
                        <div className="text-[10px] font-black text-red-400 uppercase tracking-widest">{item.category}</div>
                      </div>
                   </div>
                   <div className="text-right">
                      <div className="font-black text-red-600 italic">{item.stock}</div>
                      <div className="text-[9px] font-black text-red-400 uppercase tracking-widest tracking-widest">Units Left</div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Top Protocol Participants */}
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50">
        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Protocol Engagement</h3>
            <Users className="w-5 h-5 text-gray-400" />
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow className="border-none">
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 uppercase tracking-widest text-gray-400">Operative</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 uppercase tracking-widest text-gray-400">Volume</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 uppercase tracking-widest text-gray-400">Reliability</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 uppercase tracking-widest text-gray-400 text-right">Profile</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-50">
               {recentTransactions.map(loan => (
                 <TableRow key={loan.id} className="border-none hover:bg-gray-50 transition-colors">
                    <TableCell className="px-8 py-6">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] font-black font-heading italic text-gray-500 uppercase">{loan.user.name[0]}</div>
                         <div className="font-black text-gray-900 text-sm">{loan.user.name}</div>
                      </div>
                    </TableCell>
                    <TableCell className="px-8 py-6 font-bold text-gray-500 text-sm">{loan.loanDetails.length} Transaksions</TableCell>
                    <TableCell className="px-8 py-6">
                       <Badge className="bg-green-50 text-green-600 border-green-100 font-black text-[9px] uppercase tracking-widest">Pristine</Badge>
                    </TableCell>
                    <TableCell className="px-8 py-6 text-right">
                       <Button variant="ghost" size="sm" className="font-black uppercase tracking-widest text-[9px] gap-2">Protocol <ArrowRight className="w-3 h-3" /></Button>
                    </TableCell>
                 </TableRow>
               ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
