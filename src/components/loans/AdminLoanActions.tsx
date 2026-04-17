"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function AdminLoanActions({ loanId, currentStatus }: { loanId: string, currentStatus: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);

  const handleAction = async (action: "approve" | "reject" | "return") => {
    setLoading(true);
    
    try {
      const body = action === "reject" ? JSON.stringify({ adminNotes: rejectReason }) : undefined;
      
      const res = await fetch(`/api/loans/${loanId}/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });

      if (!res.ok) throw new Error(await res.text());

      router.refresh();
      setShowRejectForm(false);
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (currentStatus === "PENDING") {
    if (showRejectForm) {
       return (
           <div className="space-y-3 p-4 bg-gray-50 border rounded-md">
              <Textarea 
                placeholder="Alasan penolakan..." 
                value={rejectReason} 
                onChange={(e) => setRejectReason(e.target.value)} 
              />
              <div className="flex gap-2 justify-end">
                 <Button variant="outline" onClick={() => setShowRejectForm(false)} disabled={loading}>Batal</Button>
                 <Button variant="destructive" onClick={() => handleAction("reject")} disabled={loading}>Konfirmasi Tolak</Button>
              </div>
           </div>
       )
    }

    return (
      <div className="flex gap-3">
        <Button variant="outline" className="text-red-500 hover:text-red-700" onClick={() => setShowRejectForm(true)} disabled={loading}>
          Tolak Pinjaman
        </Button>
        <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleAction("approve")} disabled={loading}>
          Setujui Pinjaman
        </Button>
      </div>
    );
  }

  if (currentStatus === "APPROVED") {
    return (
      <Button onClick={() => handleAction("return")} disabled={loading}>
        Tandai Sudah Dikembalikan
      </Button>
    );
  }

  return null;
}
