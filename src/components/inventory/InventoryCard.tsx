"use client";

import { useCartStore } from "@/store/useCartStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { getStockStatus } from "@/lib/utils";
import { InventoryWithDetails } from "@/types";
import { PackagePlus } from "lucide-react";
import Image from "next/image";

export function InventoryCard({ item }: { item: InventoryWithDetails }) {
  const addItem = useCartStore((state) => state.addItem);
  const cartItems = useCartStore((state) => state.items);
  
  const status = getStockStatus(item.stock, item.lowStockThreshold);
  const cartItem = cartItems.find(i => i.inventoryId === item.id);
  const inCartQty = cartItem?.quantity || 0;
  
  const canAdd = item.stock > 0 && inCartQty < item.stock;

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-2xl border-none shadow-xl shadow-gray-200/50 rounded-3xl group">
      <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gray-50 text-gray-300 gap-2">
            <PackagePlus size={48} className="opacity-20" />
            <span className="text-xs font-black uppercase tracking-widest">No Media</span>
          </div>
        )}
        <div className="absolute top-4 right-4 shadow-xl">
          {status === "aman" && <Badge className="bg-green-500 hover:bg-green-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Tersedia</Badge>}
          {status === "rendah" && <Badge className="bg-orange-500 hover:bg-orange-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Stok Rendah</Badge>}
          {status === "habis" && <Badge variant="destructive" className="px-3 py-1 text-[10px] font-black uppercase tracking-widest">Habis</Badge>}
        </div>
      </div>
      <CardContent className="flex-1 p-6">
        <div className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">{item.category}</div>
        <h3 className="font-heading font-black text-xl line-clamp-1 text-gray-900 leading-tight" title={item.name}>{item.name}</h3>
        <p className="mt-3 text-sm text-gray-500 line-clamp-2 leading-relaxed font-medium" title={item.description || ""}>
          {item.description || "Infrastruktur aset tanpa deskripsi spesifik."}
        </p>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Available Stock</span>
          <span className={status === "habis" ? "text-red-600 font-black" : "text-gray-900 font-black"}>
            {item.stock} <span className="text-[10px] text-gray-400">Units</span>
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button 
          className="w-full h-12 rounded-2xl gap-3 font-bold uppercase tracking-widest text-xs transition-all hover:scale-[1.02] active:scale-[0.98]" 
          disabled={!canAdd}
          onClick={() => addItem({
            inventoryId: item.id,
            name: item.name,
            stock: item.stock,
            image: item.image || undefined
          })}
        >
          <PackagePlus className="w-4 h-4" />
          {inCartQty > 0 ? `Update (${inCartQty})` : "Add to Order"}
        </Button>
      </CardFooter>
    </Card>
  );
}
