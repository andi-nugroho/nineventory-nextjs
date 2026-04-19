import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { Search, PackageOpen, ArrowRight, Box } from "lucide-react";
import { cn } from "@/lib/utils";

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const params = await searchParams;
  const search = params.search || "";
  const category = params.category || "";

  const items = await prisma.inventory.findMany({
    where: {
      AND: [
        { name: { contains: search, mode: "insensitive" } },
        category ? { category: { equals: category } } : {},
      ],
    },
    orderBy: { createdAt: "desc" },
  });

  const categories = Array.from(new Set((await prisma.inventory.findMany({ select: { category: true } })).map(i => i.category)));

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
      {/* Search and Filters Card as per original design */}
      <div className="bg-white dark:bg-neutral-950 p-6 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-2xl shadow-gray-200/50">
        <form className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              name="search" 
              defaultValue={search}
              placeholder="Search equipment by name or ID..." 
              className="w-full pl-14 pr-6 py-4 rounded-2xl bg-gray-50 dark:bg-black border border-transparent focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all font-medium placeholder:text-gray-400"
            />
          </div>
          <div className="w-full md:w-56">
            <select 
              name="category" 
              defaultValue={category}
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-black border border-transparent focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all font-bold text-gray-700 dark:text-gray-200 appearance-none cursor-pointer"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-orange-600 transition-all active:scale-95 shadow-lg">
            Find Equipment
          </button>
        </form>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-32 space-y-4">
          <div className="w-24 h-24 bg-gray-100 dark:bg-neutral-950 rounded-full flex items-center justify-center mx-auto mb-6">
            <PackageOpen className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-black font-heading  text-gray-900 dark:text-white">No items found</h3>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Try adjusting your search filters.</p>
          <Link href="/inventory" className="inline-block mt-4 px-8 py-3 bg-orange-50 text-orange-600 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-orange-100 transition-all">Reset Filters</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {items.map((item) => (
            <div key={item.id} className="group bg-white dark:bg-neutral-950 rounded-[2.5rem] border border-gray-100 dark:border-white/5 overflow-hidden hover:shadow-3xl hover:shadow-orange-500/10 transition-all duration-500 flex flex-col h-full relative">
              <div className="h-56 bg-gray-50 dark:bg-gray-750 relative overflow-hidden">
                 <div className="absolute top-5 right-5 z-20">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl shadow-lg",
                      item.stock > 0 ? "bg-green-500 text-white" : "bg-red-500 text-white"
                    )}>
                      {item.stock > 0 ? "Available" : "Stock Out"}
                    </span>
                 </div>
                 
                 {item.image ? (
                   <Image 
                     src={item.image} 
                     alt={item.name} 
                     fill 
                     className="object-cover transition-transform duration-700 group-hover:scale-110" 
                   />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center opacity-10">
                      <Box className="w-24 h-24" />
                   </div>
                 )}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="p-8 flex-1 flex flex-col space-y-4">
                 <div className="flex items-start justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600 bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">
                      {item.category}
                    </span>
                 </div>
                 
                 <div className="space-y-2">
                    <h3 className="text-xl font-black font-heading  text-gray-900 dark:text-white line-clamp-1 group-hover:text-orange-500 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-medium">
                      {item.description || "No specific description available for this equipment in the database."}
                    </p>
                 </div>

                 <div className="pt-6 flex items-center justify-between border-t border-gray-50 mt-auto">
                    <div className="space-y-1">
                       <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Inventory Status</p>
                       <div className="flex items-center gap-1.5">
                          <span className="font-black text-gray-900 dark:text-white">{item.stock}</span>
                          <span className="text-gray-300 font-bold text-xs">/</span>
                          <span className="text-gray-400 font-bold text-xs">{item.stockTotal}</span>
                          <span className="text-gray-300 font-bold text-[10px] uppercase tracking-tighter">Units</span>
                       </div>
                    </div>

                    {item.stock > 0 ? (
                      <Link href={`/inventory/${item.id}`} className="p-4 bg-gray-900 text-white rounded-2xl hover:bg-orange-600 hover:rotate-12 transition-all active:scale-75 shadow-lg">
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    ) : (
                      <div className="p-4 bg-gray-100 text-gray-300 rounded-2xl cursor-not-allowed">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    )}
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
