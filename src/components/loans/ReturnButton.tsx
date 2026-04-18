"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReturnButton({ loanId }: { loanId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleReturn = async () => {
    if (!confirm("Are you sure you want to initiate the RETURN protocol for this asset?")) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/loans/${loanId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "RETURNED" }),
      });

      if (!res.ok) throw new Error("Return protocol failed");
      
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button 
      onClick={handleReturn}
      disabled={loading}
      variant="outline" 
      size="sm" 
      className="rounded-xl font-black text-[9px] uppercase tracking-widest italic border-orange-200 text-orange-600 hover:bg-orange-600 hover:text-white transition-all gap-2"
    >
      {loading ? (
        <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <RotateCcw className="w-3 h-3" />
      )}
      Return Protocol
    </Button>
  );
}
