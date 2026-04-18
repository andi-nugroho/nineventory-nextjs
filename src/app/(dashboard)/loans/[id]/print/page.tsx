import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { notFound, redirect } from "next/navigation";
import { PrinterButton } from "./PrinterButton";

interface PrintLoanPageProps {
  params: {
    id: string;
  };
}

// Simple native date formatter
function formatDate(date: Date) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }).format(date);
}

export default async function PrintLoanPage({ params }: PrintLoanPageProps) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const loan = await prisma.loan.findUnique({
    where: { id: params.id },
    include: {
      user: true,
      loanDetails: {
        include: {
          inventory: true,
        },
      },
    },
  });

  if (!loan) {
    notFound();
  }

  // Auth check: Admin or owner
  const isOwner = loan.userId === session.user.id;
  const isAdmin = session.user.role === "ADMIN";

  if (!isOwner && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Unauthorized Access</h1>
          <p className="text-gray-600">You do not have permission to view this document.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8 flex justify-center text-gray-900 font-serif">
      <div className="bg-white p-12 max-w-4xl w-full shadow-lg print:shadow-none print:w-full print:max-w-none print:p-0">
        
        {/* Header */}
        <div className="flex items-center gap-6 border-b-2 border-gray-800 pb-6 mb-8">
          <img src="/logo.svg" alt="NINEVENTORY Logo" className="w-16 h-16 object-contain" />
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-wider">NINEVENTORY OFFICE</h1>
            <p className="text-sm">Jl. Teknologi No. 9, Jakarta Selatan</p>
            <p className="text-sm">Tel: (021) 555-0199 | Email: admin@nineventory.com</p>
          </div>
          <div className="ml-auto text-right">
            <h2 className="text-xl font-bold uppercase">Bukti Peminjaman</h2>
            <p className="text-sm font-mono tracking-tighter uppercase font-bold">{loan.kodePeminjaman || `REQ-${loan.id.slice(0, 8)}`}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
          <div>
            <h3 className="font-bold border-b border-gray-300 mb-2 pb-1 uppercase text-xs text-gray-500">Peminjam</h3>
            <p className="font-bold text-lg">{loan.user.name}</p>
            <p>{loan.user.email}</p>
            {loan.user.username && <p className="text-xs text-gray-400 italic">@{loan.user.username}</p>}
          </div>
          <div className="text-right">
            <h3 className="font-bold border-b border-gray-300 mb-2 pb-1 uppercase text-xs text-gray-500">Detail Waktu</h3>
            <p>Tanggal Pinjam: <span className="font-semibold">{formatDate(loan.tanggalPinjam || loan.createdAt)}</span></p>
            {loan.tanggalKembaliRencana && (
              <p>Rencana Kembali: <span className="font-semibold">{formatDate(loan.tanggalKembaliRencana)}</span></p>
            )}
            <p className="mt-2 text-[11px]">Status: <span className="uppercase font-bold border px-1 border-gray-800">{loan.status}</span></p>
          </div>
        </div>

        {/* Table */}
        <div className="mb-8">
          <h3 className="font-bold uppercase text-xs text-gray-500 mb-2">Daftar Barang</h3>
          <table className="w-full border-collapse border border-gray-800 text-sm">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-800">
                <th className="border-r border-gray-800 px-3 py-2 text-left w-12">No</th>
                <th className="border-r border-gray-800 px-3 py-2 text-left">Nama Barang</th>
                <th className="border-r border-gray-800 px-3 py-2 text-center w-24">Jumlah</th>
                <th className="px-3 py-2 text-left">Kondisi Saat Pinjam</th>
              </tr>
            </thead>
            <tbody>
              {loan.loanDetails.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-800">
                  <td className="border-r border-gray-800 px-3 py-2 text-center">{index + 1}</td>
                  <td className="border-r border-gray-800 px-3 py-2">
                    <span className="font-bold block">{item.inventory.name}</span>
                    <span className="text-[11px] text-gray-500">{item.inventory.category}</span>
                  </td>
                  <td className="border-r border-gray-800 px-3 py-2 text-center">{item.quantity}</td>
                  <td className="px-3 py-2 text-gray-500 italic uppercase text-[11px]">{item.inventory.kondisi.replace('_', ' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Notes */}
        <div className="mb-12 text-sm italic text-gray-500 border p-4 bg-gray-50/50">
          <strong>Catatan:</strong><br />
          {loan.notes || "-"}
          <br /><br />
          * Harap menjaga barang dengan baik. Kerusakan atau kehilangan menjadi tanggung jawab peminjam.
        </div>

        {/* Signatures */}
        <div className="grid grid-cols-3 gap-8 text-center text-sm mt-12">
          <div>
            <p className="mb-20">Peminjam,</p>
            <p className="font-bold border-t border-dashed border-gray-400 pt-2 uppercase">{loan.user.name}</p>
          </div>
          <div></div>
          <div>
            <p className="mb-20">Menyetujui (Admin),</p>
            <p className="font-bold border-t border-dashed border-gray-400 pt-2">Admin NINEVENTORY</p>
          </div>
        </div>

        {/* Buttons (Hidden in Print) */}
        <PrinterButton />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; -webkit-print-color-adjust: exact; }
          .shadow-lg { box-shadow: none !important; }
        }
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;700&display=swap');
        .font-serif { font-family: 'Crimson Pro', 'Times New Roman', serif; }
      `}} />
    </div>
  );
}
