import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Check,
  X,
  FileText,
  AlertTriangle
} from "lucide-react";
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
import { ApprovalButtons } from "@/components/admin/ApprovalButtons";

export default async function AdminLoansPage() {
  const loans = await prisma.loan.findMany({
    include: {
      user: true,
      loanDetails: {
        include: {
          inventory: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const now = new Date();
  const pendingLoans = loans.filter((l) => l.status === "PENDING");
  const historyLoans = loans.filter((l) => l.status !== "PENDING");

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900 dark:text-white">Loan Approvals</h1>
        <p className="text-gray-500 font-medium">Process pending requests and review historical asset circulation.</p>
      </div>

      {/* Pending Requests Grid */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
           <h3 className="text-lg font-black font-heading uppercase tracking-widest text-gray-400 italic">Pending Requests</h3>
           <Badge className="bg-orange-50 text-orange-600 border-orange-100 font-black">{pendingLoans.length}</Badge>
        </div>

        {pendingLoans.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 border border-dashed border-gray-200 dark:border-gray-700 text-center space-y-3">
             <CheckCircle2 className="w-12 h-12 mx-auto text-green-500/20" />
             <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">All requests processed</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingLoans.map((loan) => (
              <div key={loan.id} className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 flex flex-col group hover:border-orange-500/20 transition-all">
                <div className="flex items-start justify-between mb-6">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-750 flex items-center justify-center font-black text-gray-400 text-xl font-heading italic border border-gray-100 uppercase">
                        {loan.user.name?.[0] || "U"}
                      </div>
                      <div>
                        <div className="font-black text-gray-900 dark:text-white font-heading italic text-lg">{loan.user.name}</div>
                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Code: {loan.kodePeminjaman || `#${loan.id.slice(0, 8)}`}</div>
                      </div>
                   </div>
                   <Badge className="bg-amber-50 text-amber-600 border-amber-100 font-black text-[10px] uppercase italic">Awaiting</Badge>
                </div>

                <div className="space-y-4 flex-1">
                   <div className="flex justify-between items-center text-sm border-b border-gray-50 dark:border-gray-700 pb-3">
                      <span className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Date Request</span>
                      <span className="font-black text-gray-900 dark:text-white italic">{formatDateTime(loan.tanggalPinjam)}</span>
                   </div>
                   <div className="space-y-2">
                       <span className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Requested Items</span>
                       <ul className="space-y-2">
                          {loan.loanDetails.map((item) => (
                            <li key={item.id} className="flex items-center justify-between font-bold text-sm bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700">
                               <span className="text-gray-700 dark:text-gray-300">{item.inventory.name}</span>
                               <span className="text-orange-600 font-black text-xs bg-orange-50 px-2 py-0.5 rounded-md">x{item.quantity}</span>
                            </li>
                          ))}
                       </ul>
                   </div>
                   {loan.notes && (
                     <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 text-[11px] italic text-gray-500">
                       "{loan.notes}"
                     </div>
                   )}
                </div>

                <div className="mt-8 flex gap-3">
                   <ApprovalButtons loanId={loan.id} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50">
        <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-black font-heading uppercase tracking-widest text-gray-400 italic">Loan Audit Protocol</h3>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50/50 dark:bg-gray-700/50">
              <TableRow className="border-none hover:bg-transparent">
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">User</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Items</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Borrowed</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Due Date</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Status</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 text-right">Protocol</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-50 dark:divide-gray-700">
              {historyLoans.map((loan) => {
                const isOverdue = loan.status === "APPROVED" && loan.tanggalKembaliRencana && new Date(loan.tanggalKembaliRencana) < now;

                return (
                  <TableRow key={loan.id} className="border-none hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors group">
                    <TableCell className="px-8 py-6">
                      <div className="font-black text-gray-900 dark:text-white font-heading italic">@{loan.user.username}</div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{loan.user.name}</div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                      <div className="text-gray-500 dark:text-gray-400 font-bold text-[11px] tracking-tight line-clamp-1 max-w-[200px]">
                        {loan.loanDetails.map(d => d.inventory.name).join(", ")}
                      </div>
                      <div className="text-[10px] text-orange-500 font-black uppercase">{loan.loanDetails.length} Asset(s)</div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                      <div className="text-gray-400 font-black text-[11px] uppercase">{formatDateTime(loan.tanggalPinjam)}</div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                      {loan.tanggalKembaliRencana ? (
                        <div className={cn(
                          "font-black italic text-xs uppercase tracking-tighter",
                          isOverdue ? "text-red-600" : "text-gray-900 dark:text-white"
                        )}>
                          {formatDateTime(loan.tanggalKembaliRencana)}
                        </div>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </TableCell>
                    <TableCell className="px-8 py-6">
                      <div className="flex flex-col gap-1.5 items-start">
                        <Badge className={cn(
                          "font-black text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-lg border italic shadow-sm",
                          loan.status === "RETURNED" ? "bg-blue-50 text-blue-600 border-blue-100" :
                          loan.status === "APPROVED" ? "bg-green-50 text-green-600 border-green-100" :
                          "bg-red-50 text-red-600 border-red-100"
                        )}>
                          {loan.status}
                        </Badge>
                        {isOverdue && (
                          <div className="flex items-center gap-1 text-[9px] font-black text-red-600 uppercase animate-pulse">
                            <AlertTriangle className="w-3 h-3" /> Breach
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="px-8 py-6 text-right">
                      <Link href={`/admin/loans/${loan.id}`}>
                        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-orange-50 text-gray-400 hover:text-orange-600 transition-all">
                           <FileText className="w-5 h-5" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
