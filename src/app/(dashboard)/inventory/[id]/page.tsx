import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ArrowLeft, 
  Box, 
  MapPin, 
  ShieldCheck, 
  Info,
  Clock,
  ArrowRight,
  Layers,
  Wrench
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function getKondisiLabel(kondisi: string) {
  switch (kondisi) {
    case "BAIK": return "Baik";
    case "RUSAK_RINGAN": return "Rusak Ringan";
    case "RUSAK_BERAT": return "Rusak Berat";
    default: return kondisi;
  }
}

export default async function ItemDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const item = await prisma.inventory.findUnique({
    where: { id: params.id },
  });

  if (!item) {
    notFound();
  }

  const isAvailable = item.stock > 0;

  return (
    <div className="max-w-5xl mx-auto pb-24 space-y-12">
      {/* Back Button */}
      <Link href="/inventory" className="inline-flex items-center gap-2 text-gray-400 hover:text-orange-600 font-black uppercase tracking-widest text-[10px] italic transition-all group">
         <div className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group-hover:border-orange-500/20 group-hover:bg-orange-50 shadow-sm">
            <ArrowLeft className="w-4 h-4" />
         </div>
         Central Database
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Section */}
        <div className="relative aspect-square rounded-[3rem] bg-white dark:bg-gray-800 border-4 border-white dark:border-gray-700 shadow-3xl shadow-gray-200/50 overflow-hidden group">
            {item.image ? (
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center opacity-10">
                    <Box className="w-32 h-32" />
                </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-600/10 to-transparent" />
            
            <div className="absolute top-8 left-8">
                <Badge className={cn(
                    "font-black text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-2xl italic",
                    isAvailable ? "bg-green-500 text-white" : "bg-red-500 text-white"
                )}>
                    {isAvailable ? "Asset Optimal" : "Asset Depleted"}
                </Badge>
            </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
                <Badge variant="outline" className="border-orange-200 text-orange-600 bg-orange-50 font-black tracking-widest text-[10px] uppercase italic">
                    {item.category}
                </Badge>
                <h1 className="text-5xl font-black font-heading italic tracking-tighter text-gray-900 dark:text-white leading-none">
                    {item.name}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-lg font-medium leading-relaxed max-w-lg">
                    {item.description || "Detailed asset specification currently undergoing database synchronization. Please contact administration for specific telemetry data."}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {[
                    { label: "Stok Tersedia", val: `${item.stock}/${item.stockTotal}`, icon: Layers, sub: "Units" },
                    { label: "Kondisi", val: getKondisiLabel(item.kondisi), icon: Wrench, sub: "Status" },
                    { label: "Lokasi", val: item.location || "Unassigned", icon: MapPin, sub: "Location" },
                    { label: "Status", val: item.stock > item.lowStockThreshold ? "Reliable" : "Critical", icon: Info, sub: "Health" },
                ].map((spec, i) => (
                    <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm space-y-3">
                        <div className="p-2.5 bg-gray-50 dark:bg-gray-900 rounded-xl w-fit">
                            <spec.icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 italic">{spec.label}</p>
                            <div className="flex items-baseline gap-1">
                                <span className={cn(
                                    "font-black text-xl italic tracking-tighter uppercase",
                                    spec.label === "Status" && spec.val === "Critical" ? "text-red-600" : "text-gray-900 dark:text-white"
                                )}>
                                    {spec.val}
                                </span>
                                <span className="text-[8px] font-black text-gray-300 uppercase">{spec.sub}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-8 border-t border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-4">
                {isAvailable ? (
                    <Link href={`/loans/new?item_id=${item.id}`} className="flex-1">
                        <Button className="w-full h-16 bg-[#FF6626] hover:bg-orange-700 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-xs italic gap-3 shadow-2xl shadow-orange-500/30 group">
                            Initiate Allocation protocol <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                ) : (
                    <Button disabled className="flex-1 h-16 bg-gray-200 text-gray-400 rounded-[1.5rem] font-black uppercase tracking-widest text-xs italic gap-3 cursor-not-allowed">
                        Allocation Protocol Locked
                    </Button>
                )}
                <Button variant="outline" className="h-16 px-10 rounded-[1.5rem] border-gray-200 dark:border-gray-700 font-bold text-gray-500 hover:text-gray-900 flex-shrink-0">
                    Bookmark
                </Button>
            </div>

            <div className="flex items-center gap-3 p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100/50">
                <Clock className="w-4 h-4 text-blue-500" />
                <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest italic">Sync ID: {item.id.slice(0, 12)}</p>
            </div>
        </div>
      </div>
    </div>
  );
}
