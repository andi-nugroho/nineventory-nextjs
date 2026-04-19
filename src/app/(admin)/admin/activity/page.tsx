import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Eye,
  User,
  Clock,
  Box
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function ActivityPage() {
  const activities = await prisma.loan.findMany({
    include: {
      user: true,
      loanDetails: {
        include: {
          inventory: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight  text-gray-900">Activity Protocol</h1>
        <p className="text-gray-500 font-medium">Historical audit trail of all asset movements and authorizations.</p>
      </div>

      <div className="bg-white dark:bg-neutral-950 rounded-[2.5rem] border border-gray-100 dark:border-white/5 overflow-hidden shadow-2xl shadow-gray-200/50">
        <div className="p-8 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
            <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 ">Full System Logs</h3>
            <Badge className="bg-orange-50 text-orange-600 border-orange-100 font-black tracking-widest text-[10px] uppercase ">{activities.length} Events Logged</Badge>
        </div>
        
        <div className="overflow-x-auto">
          {activities.length === 0 ? (
            <div className="p-20 text-center space-y-4">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto opacity-20">
                    <Activity className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs">No protocol logs detected</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow className="border-none">
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Operative</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Allocation</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Timestamp</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Status</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 text-right">Verification</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-50">
                {activities.map((item) => (
                  <TableRow key={item.id} className="border-none hover:bg-gray-50 transition-colors group">
                    <TableCell className="px-8 py-6">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-gray-400 text-sm font-heading  uppercase">
                                {item.user.name[0]}
                            </div>
                            <div>
                                <div className="font-black text-gray-900 group-hover:text-black transition-colors">{item.user.name}</div>
                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ID #{item.id.slice(0, 8)}</div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <div className="space-y-1">
                            {item.loanDetails.map((detail, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-xs font-bold text-gray-500">
                                    <Box className="w-3 h-3 text-orange-500/50" />
                                    {detail.inventory.name} <span className="text-[10px] opacity-50">(x{detail.quantity})</span>
                                </div>
                            ))}
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <div className="flex flex-col">
                            <span className="text-gray-900 font-bold text-sm tracking-tight">{formatDateTime(item.createdAt)}</span>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Protocol Stamped</span>
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <Badge className={cn(
                            "font-black text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-lg border ",
                            item.status === "RETURNED" ? "bg-blue-50 text-blue-600 border-blue-100 shadow-sm shadow-blue-500/10" :
                            item.status === "APPROVED" ? "bg-green-50 text-green-600 border-green-100 shadow-sm shadow-green-500/10" :
                            "bg-amber-50 text-amber-600 border-amber-100 shadow-sm shadow-amber-500/10"
                        )}>
                            {item.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="px-8 py-6 text-right">
                        <Link href={`/admin/loans/${item.id}`}>
                            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-orange-50 text-gray-400 hover:text-orange-600 transition-all">
                                <Eye className="w-5 h-5" />
                            </Button>
                        </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
}
