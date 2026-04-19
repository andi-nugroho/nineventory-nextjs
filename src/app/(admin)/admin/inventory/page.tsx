import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Box, MapPin } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Map kondisi enum to display labels
function getKondisiLabel(kondisi: string) {
  switch (kondisi) {
    case "BAIK": return { label: "Baik", color: "bg-green-100 text-green-700" };
    case "RUSAK_RINGAN": return { label: "Rusak Ringan", color: "bg-yellow-100 text-yellow-700" };
    case "RUSAK_BERAT": return { label: "Rusak Berat", color: "bg-red-100 text-red-700" };
    default: return { label: kondisi, color: "bg-gray-100 text-gray-700" };
  }
}

export default async function AdminInventoryPage() {
  const items = await prisma.inventory.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-black font-heading tracking-tight  text-gray-900 dark:text-white">Manage Inventory</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Add, update, or remove assets from the database.</p>
        </div>
        <Link href="/admin/inventory/new">
          <Button className="bg-[#FF6626] hover:bg-[#E55B22] text-white rounded-xl px-6 py-6 font-bold shadow-xl shadow-orange-500/20 transition-all hover:scale-105 active:scale-95 gap-2 uppercase tracking-widest text-xs">
            <Plus className="w-4 h-4" /> Add New Item
          </Button>
        </Link>
      </div>

      <div className="bg-white dark:bg-neutral-950 rounded-3xl border border-gray-100 dark:border-white/5 overflow-hidden shadow-2xl shadow-gray-200/50">
        <div className="p-6 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
            <h3 className="text-lg font-black font-heading uppercase tracking-widest text-gray-400 ">Inventory Master List</h3>
            <Badge className="bg-orange-50 text-orange-600 border-orange-100 font-black">{items.length} TOTAL ITEMS</Badge>
        </div>
        <div className="overflow-x-auto">
          <Table className="w-full text-left">
            <TableHeader className="bg-gray-50 dark:bg-gray-700/50">
               <TableRow className="hover:bg-transparent border-b-gray-100">
                 <TableHead className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-gray-400">Image</TableHead>
                 <TableHead className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-gray-400">Item Name</TableHead>
                 <TableHead className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-gray-400">Category</TableHead>
                 <TableHead className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-gray-400">Stock (Avail/Total)</TableHead>
                 <TableHead className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-gray-400">Kondisi</TableHead>
                 <TableHead className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-gray-400">Lokasi</TableHead>
                 <TableHead className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-gray-400 text-right">Actions</TableHead>
               </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-50">
              {items.length === 0 ? (
                 <TableRow>
                   <TableCell colSpan={7} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 opacity-20">
                         <Box className="w-16 h-16" />
                         <p className="font-black uppercase tracking-widest">Inventory is Empty</p>
                      </div>
                   </TableCell>
                 </TableRow>
              ) : items.map((item) => {
                const kondisiInfo = getKondisiLabel(item.kondisi);
                return (
                  <TableRow key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors border-none group">
                    <TableCell className="px-6 py-5">
                       <div className="w-16 h-16 relative overflow-hidden rounded-2xl bg-gray-50 border border-gray-100 shadow-sm group-hover:scale-105 transition-transform">
                          {item.image ? (
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                          ) : (
                            <Box className="w-8 h-8 text-gray-200 absolute inset-0 m-auto" />
                          )}
                       </div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                       <div className="font-black text-gray-900 dark:text-white text-lg font-heading  line-clamp-1">{item.name}</div>
                       <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">UUID: {item.id.slice(0, 8)}</div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                       <span className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 text-[10px] font-black uppercase tracking-widest border border-orange-100">
                          {item.category}
                       </span>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                       <div className="flex items-center gap-2">
                          <span className={cn(
                            "text-lg font-black",
                            item.stock > item.lowStockThreshold ? "text-green-600" : "text-red-500"
                          )}>{item.stock}</span>
                          <span className="text-gray-300 font-bold">/</span>
                          <span className="text-gray-400 font-black text-sm">{item.stockTotal}</span>
                       </div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                       <span className={cn(
                         "px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest",
                         kondisiInfo.color
                       )}>
                         {kondisiInfo.label}
                       </span>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                       <div className="flex items-center gap-1.5 text-gray-500 text-xs font-medium">
                          <MapPin className="w-3 h-3 text-orange-500/50 flex-shrink-0" />
                          <span className="truncate max-w-[140px]">{item.location || "-"}</span>
                       </div>
                    </TableCell>
                    <TableCell className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/inventory/${item.id}/edit`}>
                          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-blue-50 text-blue-600 transition-all">
                             <Edit className="w-5 h-5" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-red-50 text-red-500 transition-all">
                           <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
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
