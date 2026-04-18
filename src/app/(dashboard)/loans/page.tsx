import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  History, 
  ArrowRight, 
  Printer, 
  Eye,
  Plus,
  Box
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export default async function LoansPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const loans = await prisma.loan.findMany({
    where: { userId: session.user.id },
    include: {
      loanDetails: {
        include: {
          inventory: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900">Allocation History</h1>
          <p className="text-gray-500 font-medium">Tracking your personal asset involvement and protocol status.</p>
        </div>
        <Link href="/inventory">
          <Button className="h-12 px-6 bg-gray-900 hover:bg-black text-white rounded-2xl shadow-xl transition-all font-black uppercase tracking-widest text-[10px] gap-2 italic">
            <Plus className="w-4 h-4" /> New Request Protocol
          </Button>
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50">
        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Personal Manifest</h3>
            <Badge className="bg-orange-50 text-orange-600 border-orange-100 font-black tracking-widest text-[10px] uppercase italic">{loans.length} Protocols Active</Badge>
        </div>
        
        <div className="overflow-x-auto">
          {loans.length === 0 ? (
            <div className="p-20 text-center space-y-4">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto opacity-20">
                    <History className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs italic">No prior allocations detected in your profile</p>
                <Link href="/inventory" className="inline-block mt-4 text-orange-500 font-bold hover:underline italic">Initiate First Allocation <ArrowRight className="inline w-3 h-3 ml-1" /></Link>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow className="border-none">
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Request Trace</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Assets Involved</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Timestamp</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Status</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 text-right">Verification</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-50 text-[11px] font-bold">
                {loans.map((loan) => (
                  <TableRow key={loan.id} className="border-none hover:bg-gray-50 transition-colors group">
                    <TableCell className="px-8 py-6">
                        <div className="flex flex-col">
                            <span className="text-gray-900 group-hover:text-orange-600 transition-colors text-sm italic font-black uppercase tracking-tighter">REQ-{loan.id.slice(0, 8)}</span>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Protocol ID</span>
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <div className="space-y-1.5">
                            {loan.loanDetails.map((detail, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-gray-600 group-hover:text-gray-900 transition-colors">
                                    <Box className="w-3 h-3 text-orange-500/50" />
                                    {detail.inventory.name} <span className="text-[10px] opacity-40 font-black italic">x{detail.quantity}</span>
                                </div>
                            ))}
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <div className="flex flex-col">
                            <span className="text-gray-900 font-bold text-sm tracking-tight">{formatDateTime(loan.createdAt)}</span>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stamped Time</span>
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <Badge className={cn(
                            "font-black text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-lg border shadow-sm italic",
                            loan.status === "RETURNED" ? "bg-blue-50 text-blue-600 border-blue-100" :
                            loan.status === "APPROVED" ? "bg-green-50 text-green-600 border-green-100" :
                            loan.status === "REJECTED" ? "bg-red-50 text-red-600 border-red-100" :
                            "bg-amber-50 text-amber-600 border-amber-100"
                        )}>
                            {loan.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-orange-50 text-gray-400 hover:text-orange-600 transition-all">
                                <Eye className="w-4 h-4" />
                            </Button>
                            {loan.status === "APPROVED" && (
                              <Link href={`/loans/${loan.id}/print`} target="_blank">
                                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-all">
                                    <Printer className="w-4 h-4" />
                                </Button>
                              </Link>
                            )}
                        </div>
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
