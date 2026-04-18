"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Plus, 
  Upload, 
  X, 
  Box, 
  ShieldCheck, 
  MapPin, 
  Activity,
  ArrowLeft,
  ChevronRight
} from "lucide-react";
import Image from "next/image";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function NewInventoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    stockTotal: "0",
    stock: "0",
    kondisi: "BAIK",
    location: "",
    lowStockThreshold: "5",
    description: "",
  });
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    let imageUrl = undefined;

    try {
      if (imageFile) {
        const fileData = new FormData();
        fileData.append("file", imageFile);
        
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: fileData,
        });

        if (!uploadRes.ok) throw new Error("Image upload failed");
        
        const { url } = await uploadRes.json();
        imageUrl = url;
      }

      const postRes = await fetch("/api/inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          category: formData.category,
          stockTotal: parseInt(formData.stockTotal),
          stock: parseInt(formData.stock),
          kondisi: formData.kondisi,
          location: formData.location,
          lowStockThreshold: parseInt(formData.lowStockThreshold),
          description: formData.description,
          image: imageUrl
        }),
      });

      if (!postRes.ok) {
        throw new Error(await postRes.text());
      }

      router.push("/admin/inventory");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link href="/admin/inventory" className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors text-[10px] font-black uppercase tracking-widest italic mb-2">
            <ArrowLeft className="w-3 h-3" /> Back to Matrix
          </Link>
          <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900 dark:text-white uppercase flex items-center gap-3">
             <Plus className="w-8 h-8 text-orange-500" />
             Register Asset
          </h1>
          <p className="text-gray-500 font-medium">Inject new resource parameters into the secure inventory mainframe.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 p-8 space-y-8">
              <div className="space-y-6">
                 <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Asset Identity</Label>
                       <Input 
                         required 
                         placeholder="e.g. NVIDIA RTX 4090 v2"
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-bold focus:ring-[#FF6626]"
                         value={formData.name} 
                         onChange={e => setFormData({...formData, name: e.target.value})} 
                       />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Classification Category</Label>
                       <Input 
                         required 
                         placeholder="e.g. Processing Units"
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-bold focus:ring-[#FF6626]"
                         value={formData.category} 
                         onChange={e => setFormData({...formData, category: e.target.value})} 
                       />
                    </div>
                 </div>

                 <div className="grid sm:grid-cols-3 gap-6">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Total Stock</Label>
                       <Input 
                         type="number" 
                         min="0" 
                         required 
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-black italic focus:ring-[#FF6626]"
                         value={formData.stockTotal} 
                         onChange={e => {
                            const val = e.target.value;
                            setFormData({...formData, stockTotal: val, stock: val}); // Set available = total by default for new
                         }} 
                       />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Kondisi Asset</Label>
                       <Select value={formData.kondisi} onValueChange={(v: string | null) => setFormData({...formData, kondisi: v || "BAIK"})}>
                          <SelectTrigger className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-black italic">
                             <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-gray-100 font-black italic">
                             <SelectItem value="BAIK">Pristine (Baik)</SelectItem>
                             <SelectItem value="RUSAK_RINGAN">Compromised (Rusak Ringan)</SelectItem>
                             <SelectItem value="RUSAK_BERAT">Critically Damaged</SelectItem>
                          </SelectContent>
                       </Select>
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Deploy Location</Label>
                       <Input 
                         required 
                         placeholder="e.g. Sector-A2"
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-bold focus:ring-[#FF6626]"
                         value={formData.location} 
                         onChange={e => setFormData({...formData, location: e.target.value})} 
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Description Logic</Label>
                    <Textarea 
                      rows={4} 
                      placeholder="Detailed asset specifications and technical parameters..."
                      className="bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-2xl font-medium focus:ring-[#FF6626]"
                      value={formData.description} 
                      onChange={e => setFormData({...formData, description: e.target.value})} 
                    />
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-8">
           <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl shadow-gray-200/50 p-8 space-y-6">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1 flex items-center gap-2">
                 <Activity className="w-3 h-3 text-orange-500" />
                 Visual Signature
              </h3>
              
              <div className="space-y-4">
                {imagePreview ? (
                  <div className="relative aspect-square w-full border-2 border-orange-500/20 rounded-3xl overflow-hidden bg-gray-50">
                    <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                    <button 
                      type="button" 
                      onClick={clearImage} 
                      className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-xl shadow-xl transition-all hover:scale-110 active:scale-90"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-100 dark:border-gray-700 rounded-[2rem] p-10 text-center hover:bg-gray-50/50 dark:hover:bg-gray-900 transition-all cursor-pointer relative group">
                    <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <div className="space-y-3">
                       <Upload className="w-10 h-10 mx-auto text-gray-200 group-hover:text-orange-500 transition-colors" />
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic group-hover:text-gray-600 transition-colors">Inject Image Node</p>
                    </div>
                  </div>
                )}
              </div>
           </div>

           <div className="bg-[#FF6626] rounded-[2rem] p-8 shadow-2xl shadow-orange-500/30 text-white space-y-6">
              <div className="space-y-2">
                 <Label className="text-[10px] font-black uppercase tracking-widest text-white/50 italic px-1">Critical Threshold</Label>
                 <Input 
                   type="number" 
                   min="0" 
                   required 
                   className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/30 rounded-xl font-black italic focus:ring-white"
                   value={formData.lowStockThreshold} 
                   onChange={e => setFormData({...formData, lowStockThreshold: e.target.value})} 
                 />
                 <p className="text-[9px] font-bold text-white/40 uppercase italic px-1">Trigger system alert when stock drops below this value</p>
              </div>

              <div className="pt-2">
                 {error && <div className="text-white bg-red-500/50 p-3 rounded-xl text-xs font-bold italic mb-4 border border-red-500/20">Protocol Error: {error}</div>}
                 
                 <Button 
                   type="submit" 
                   disabled={loading}
                   className="w-full bg-white text-orange-600 hover:bg-orange-50 rounded-xl py-6 font-black uppercase tracking-widest text-xs gap-2 shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] active:scale-95"
                 >
                   {loading ? "Authorizing..." : "Execute Registration"}
                   <ChevronRight className={cn("w-4 h-4 transition-transform", !loading && "group-hover:translate-x-1")} />
                 </Button>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
}
