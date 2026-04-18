"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ApprovalButtons({ loanId }: { loanId: string }) {
  const [loading, setLoading] = useState<"APPROVED" | "REJECTED" | null>(null);
  const router = useRouter();

  const handleStatusUpdate = async (status: "APPROVED" | "REJECTED") => {
    setLoading(status);
    try {
      const res = await fetch(`/api/loans/${loanId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error("Failed to update protocol status");
      
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex gap-3 w-full">
      <Button 
        onClick={() => handleStatusUpdate("APPROVED")}
        disabled={!!loading}
        className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl font-black uppercase tracking-widest text-[10px] h-12 shadow-lg shadow-green-500/20 gap-2 transition-all active:scale-95"
      >
        {loading === "APPROVED" ? (
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <Check className="w-4 h-4" />
        )}
        Approve
      </Button>
      <Button 
        onClick={() => handleStatusUpdate("REJECTED")}
        disabled={!!loading}
        variant="ghost" 
        className="bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-black uppercase tracking-widest text-[10px] h-12 gap-2 transition-all active:scale-95"
      >
        {loading === "REJECTED" ? (
          <span className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
        ) : (
          <X className="w-4 h-4" />
        )}
        Reject
      </Button>
    </div>
  );
}
