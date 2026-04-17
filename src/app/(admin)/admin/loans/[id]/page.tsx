import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { LoanStatusBadge } from "@/components/loans/LoanStatusBadge";
import { AdminLoanActions } from "@/components/loans/AdminLoanActions";
import { formatDateTime } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default async function AdminLoanDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const loan = await prisma.loan.findUnique({
    where: { id: params.id },
    include: {
      user: { select: { name: true, email: true } },
      loanDetails: { include: { inventory: true } },
    },
  });

  if (!loan) return notFound();

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
         <Link href="/admin/loans">
            <Button variant="outline" size="icon"><ArrowLeft className="w-4 h-4" /></Button>
         </Link>
         <h1 className="text-3xl font-bold tracking-tight">Detail Peminjaman</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
             <CardHeader className="bg-gray-50 border-b">
                 <div className="flex justify-between items-start">
                     <div>
                         <CardTitle className="text-lg">Informasi Peminjam</CardTitle>
                         <p className="text-sm text-gray-500 mt-1">{loan.user.name} ({loan.user.email})</p>
                     </div>
                     <LoanStatusBadge status={loan.status} />
                 </div>
             </CardHeader>
             <CardContent className="pt-6">
                 <div className="grid grid-cols-2 gap-y-4 text-sm">
                     <div>
                         <p className="text-gray-500">ID Transaksi</p>
                         <p className="font-medium font-mono">{loan.id}</p>
                     </div>
                     <div>
                         <p className="text-gray-500">Tanggal Pengajuan</p>
                         <p className="font-medium">{formatDateTime(loan.createdAt)}</p>
                     </div>
                     <div className="col-span-2">
                         <p className="text-gray-500 mb-1">Catatan Pengguna</p>
                         <p className="p-3 bg-gray-50 rounded-md text-gray-700 whitespace-pre-wrap border">
                            {loan.notes || "-"}
                         </p>
                     </div>
                     {loan.status === "REJECTED" && loan.adminNotes && (
                         <div className="col-span-2">
                             <p className="text-red-500 mb-1">Catatan Penolakan Admin</p>
                             <p className="p-3 bg-red-50 rounded-md text-red-700 border border-red-100">
                                {loan.adminNotes}
                             </p>
                         </div>
                     )}
                 </div>
             </CardContent>
          </Card>

          <Card>
              <CardHeader>
                  <CardTitle className="text-lg">Detail Barang Pinjaman</CardTitle>
              </CardHeader>
              <CardContent>
                  <ul className="divide-y">
                      {loan.loanDetails.map((detail) => (
                           <li key={detail.id} className="py-3 flex justify-between items-center group">
                               <div>
                                   <p className="font-medium">{detail.inventory.name}</p>
                                   <p className="text-sm text-gray-500">{detail.inventory.category}</p>
                               </div>
                               <div className="text-right">
                                   <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-100">
                                       x {detail.quantity}
                                   </span>
                               </div>
                           </li>
                      ))}
                  </ul>
              </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
           <Card>
               <CardHeader>
                   <CardTitle className="text-lg">Aksi Transaksi</CardTitle>
               </CardHeader>
               <CardContent>
                   <AdminLoanActions loanId={loan.id} currentStatus={loan.status} />
               </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
