import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Check,
  X,
  FileText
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

  const pendingLoans = loans.filter((l) => l.status === "PENDING");
  const historyLoans = loans.filter((l) => l.status !== "PENDING");

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900">Loan Approvals</h1>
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
                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ID: #{loan.id.slice(0, 8)}</div>
                      </div>
                   </div>
                   <Badge className="bg-amber-50 text-amber-600 border-amber-100 font-black text-[10px] uppercase italic">Awaiting</Badge>
                </div>

                <div className="space-y-4 flex-1">
                   <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                      <span className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Date Request</span>
                      <span className="font-black text-gray-900 dark:text-white italic">{formatDateTime(loan.createdAt)}</span>
                   </div>
                   <div className="space-y-2">
                       <span className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Requested Items</span>
                       <ul className="space-y-2">
                          {loan.loanDetails.map((item) => (
                            <li key={item.id} className="flex items-center justify-between font-bold text-sm bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl border border-gray-100">
                               <span className="text-gray-700 dark:text-gray-300">{item.inventory.name}</span>
                               <span className="text-orange-600 font-black text-xs bg-orange-50 px-2 py-0.5 rounded-md">x{item.quantity}</span>
                            </li>
                          ))}
                       </ul>
                   </div>
                </div>

                <div className="mt-8 flex gap-3">
                   <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl font-black uppercase tracking-widest text-[10px] h-12 shadow-lg shadow-green-500/20 gap-2">
                      <Check className="w-4 h-4" /> Approve
                   </Button>
                   <Button variant="ghost" className="bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-black uppercase tracking-widest text-[10px] h-12 gap-2">
                      <X className="w-4 h-4" /> Reject
                   </Button>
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
            <TableHeader className="bg-gray-50 dark:bg-gray-700/50">
              <TableRow className="border-none hover:bg-transparent">
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">User</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Items</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Timestamp</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Due Date</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Status</TableHead>
                <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 text-right">Protocol</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-50">
              {historyLoans.map((loan) => (
                <TableRow key={loan.id} className="border-none hover:bg-gray-50 transition-colors group">
                  <TableCell className="px-8 py-6">
                    <div className="font-black text-gray-900 dark:text-white font-heading italic">{loan.user.name}</div>
                  </TableCell>
                  <TableCell className="px-8 py-6">
                    <span className="text-gray-500 font-bold text-sm tracking-tight">{loan.loanDetails.length} Secure Asset(s)</span>
                  </TableCell>
                  <TableCell className="px-8 py-6">
                    <span className="text-gray-400 font-black text-[11px] uppercase">{formatDateTime(loan.createdAt)}</span>
                  </TableCell>
                  <TableCell className="px-8 py-6">
                    <span className="text-gray-900 dark:text-white font-black italic text-sm">
                      {"returnDate" in loan && loan.returnDate ? formatDateTime(loan.returnDate as Date) : "-"}
                    </span>
                  </TableCell>
                  <TableCell className="px-8 py-6">
                    <Badge className={cn(
                      "font-black text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-lg border italic",
                      loan.status === "RETURNED" ? "bg-blue-50 text-blue-600 border-blue-100" :
                      loan.status === "APPROVED" ? "bg-green-50 text-green-600 border-green-100" :
                      "bg-red-50 text-red-600 border-red-100"
                    )}>
                      {loan.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-8 py-6 text-right">
                    <Button variant="ghost" size="icon" className="rounded-xl hover:bg-orange-50 text-gray-400 hover:text-orange-600 transition-all">
                       <FileText className="w-5 h-5" />
                    </Button>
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
