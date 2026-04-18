"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Upload, 
  X, 
  Loader2, 
  Trash2, 
  ArrowLeft, 
  ChevronRight,
  Activity,
  ShieldCheck,
  Edit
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

interface InventoryFormData {
  name: string;
  category: string;
  stockTotal: string;
  stock: string;
  kondisi: string;
  location: string;
  lowStockThreshold: string;
  description: string;
}

export default function EditInventoryPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState<InventoryFormData>({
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
  const [existingImage, setExistingImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await fetch(`/api/inventory/${id}`);
        if (!res.ok) throw new Error("Gagal mengambil data barang");
        const data = await res.json();
        
        setFormData({
          name: data.name || "",
          category: data.category || "",
          stockTotal: (data.stockTotal ?? 0).toString(),
          stock: (data.stock ?? 0).toString(),
          kondisi: (data.kondisi ?? "BAIK") as string,
          location: data.location || "",
          lowStockThreshold: (data.lowStockThreshold ?? 5).toString(),
          description: data.description || "",
        });
        
        if (data.image) {
          setExistingImage(data.image);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setFetching(false);
      }
    };
    
    fetchItem();
  }, [id]);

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
    setExistingImage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    let imageUrl = existingImage;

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

      const putRes = await fetch(`/api/inventory/${id}`, {
        method: "PUT",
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

      if (!putRes.ok) {
        throw new Error(await putRes.text());
      }

      router.push("/admin/inventory");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you certain you wish to terminate this asset node?")) return;
    
    try {
        const res = await fetch(`/api/inventory/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error(await res.text());
        router.push("/admin/inventory");
        router.refresh();
    } catch (err: any) {
        alert("Termination Failed: " + err.message);
    }
  }

  const displayImage = imagePreview || existingImage;

  if (fetching) {
      return (
        <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-orange-500" />
          <p className="font-black text-[10px] uppercase tracking-widest text-gray-400 italic">Syncing with Mainframe...</p>
        </div>
      )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link href="/admin/inventory" className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors text-[10px] font-black uppercase tracking-widest italic mb-2">
            <ArrowLeft className="w-3 h-3" /> Back to Matrix
          </Link>
          <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900 dark:text-white uppercase flex items-center gap-3">
             <Edit className="w-8 h-8 text-blue-500" />
             Edit Asset Node
          </h1>
          <p className="text-gray-500 font-medium">Reconfigure existing resource parameters and sync with the database.</p>
        </div>
        <Button 
          variant="destructive" 
          onClick={handleDelete}
          className="rounded-xl font-black uppercase tracking-widest text-[10px] h-12 gap-2 shadow-xl shadow-red-500/20"
        >
            <Trash2 className="w-4 h-4" /> Terminate Node
        </Button>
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
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-bold focus:ring-[#FF6626]"
                         value={formData.name} 
                         onChange={e => setFormData(prev => ({...prev, name: e.target.value}))} 
                       />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Classification Category</Label>
                       <Input 
                         required 
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-bold focus:ring-[#FF6626]"
                         value={formData.category} 
                         onChange={e => setFormData(prev => ({...prev, category: e.target.value}))} 
                       />
                    </div>
                 </div>

                 <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Total Mainframe Stock (Fixed)</Label>
                       <Input 
                         type="number" 
                         min="0" 
                         required 
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-black italic focus:ring-[#FF6626]"
                         value={formData.stockTotal} 
                         onChange={e => setFormData(prev => ({...prev, stockTotal: e.target.value}))} 
                       />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Available Units (Current Cycle)</Label>
                       <Input 
                         type="number" 
                         min="0" 
                         required 
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-black italic focus:ring-blue-500"
                         value={formData.stock} 
                         onChange={e => setFormData(prev => ({...prev, stock: e.target.value}))} 
                       />
                    </div>
                 </div>

                 <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Integrity Condition</Label>
                       <Select value={formData.kondisi} onValueChange={(v: string | null) => setFormData(prev => {
                          const next: InventoryFormData = { ...prev, kondisi: v || "BAIK" };
                          return next;
                       })}>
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
                         className="h-12 bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-xl font-bold focus:ring-[#FF6626]"
                         value={formData.location} 
                         onChange={e => setFormData(prev => ({...prev, location: e.target.value}))} 
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic px-1">Description Logic</Label>
                    <Textarea 
                      rows={4} 
                      className="bg-gray-50/50 dark:bg-gray-900 border-gray-100 dark:border-gray-700 rounded-2xl font-medium focus:ring-[#FF6626]"
                      value={formData.description} 
                      onChange={e => setFormData(prev => ({...prev, description: e.target.value}))} 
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
                {displayImage ? (
                  <div className="relative aspect-square w-full border-2 border-orange-500/20 rounded-3xl overflow-hidden bg-gray-50">
                    <Image src={displayImage} alt="Preview" fill className="object-cover" />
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
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic group-hover:text-gray-600 transition-colors">Replace Image Node</p>
                    </div>
                  </div>
                )}
              </div>
           </div>

           <div className="bg-[#FF6626] rounded-[2rem] p-8 shadow-2xl shadow-orange-500/30 text-white space-y-6">
              <div className="space-y-2">
                 <Label className="text-[10px] font-black uppercase tracking-widest text-white/50 italic px-1">Alert Threshold</Label>
                 <Input 
                   type="number" 
                   min="0" 
                   required 
                   className="h-12 bg-white/10 border-white/20 text-white rounded-xl font-black italic focus:ring-white"
                   value={formData.lowStockThreshold} 
                   onChange={e => setFormData(prev => ({...prev, lowStockThreshold: e.target.value}))} 
                 />
              </div>

              <div className="pt-2">
                 {error && <div className="text-white bg-red-500/50 p-3 rounded-xl text-xs font-bold italic mb-4 border border-red-500/20">Sync Error: {error}</div>}
                 
                 <Button 
                   type="submit" 
                   disabled={loading}
                   className="w-full bg-white text-orange-600 hover:bg-orange-50 rounded-xl py-6 font-black uppercase tracking-widest text-xs gap-2 shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] active:scale-95"
                 >
                   {loading ? "Syncing..." : "Update Asset Node"}
                   <ChevronRight className={cn("w-4 h-4 transition-transform", !loading && "group-hover:translate-x-1")} />
                 </Button>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
}
