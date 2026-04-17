"use client";

import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, AlertCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQty, clearCart, totalItems } = useCartStore();
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (items.length === 0) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/loans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(i => ({ inventoryId: i.inventoryId, quantity: i.quantity })),
          notes
        }),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      clearCart();
      router.push("/loans");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <h2 className="text-2xl font-bold text-gray-700">Keranjang Kosong</h2>
        <p className="text-gray-500">Anda belum memilih barang untuk dipinjam.</p>
        <Link href="/inventory">
          <Button>Pilih Barang</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight">Keranjang Pinjaman</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          {error && (
             <div className="bg-red-50 text-red-600 p-4 flex items-center gap-3 rounded-md border border-red-200">
               <AlertCircle className="w-5 h-5 flex-shrink-0" />
               <p className="text-sm">{error}</p>
             </div>
          )}
          {items.map((item) => (
            <Card key={item.inventoryId} className="flex overflow-hidden">
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 bg-gray-100 flex-shrink-0">
                {item.image ? (
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                    No Image
                  </div>
                )}
              </div>
              <CardContent className="flex-1 p-4 flex flex-col justify-between">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-semibold line-clamp-1">{item.name}</h3>
                    <p className="text-sm text-gray-500">Sisa Stok: {item.stock}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 -mt-2 -mr-2"
                    onClick={() => removeItem(item.inventoryId)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 mt-auto">
                  <span className="text-sm font-medium">Jumlah:</span>
                  <Input 
                    type="number" 
                    min={1} 
                    max={item.stock} 
                    value={item.quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (!isNaN(val) && val > 0 && val <= item.stock) {
                        updateQty(item.inventoryId, val);
                      }
                    }}
                    className="w-20 h-8"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Total Barang</span>
                <span className="font-semibold">{totalItems()} item</span>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Catatan Peminjaman (Opsional)</label>
                <Textarea 
                  placeholder="Misal: Untuk meeting direksi" 
                  className="resize-none h-24"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" onClick={handleSubmit} disabled={loading}>
                {loading ? "Memproses..." : "Ajukan Pinjaman"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
