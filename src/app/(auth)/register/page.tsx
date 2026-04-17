"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Apple, Chrome, Github, Loader2 } from "lucide-react";
import Image from "next/image";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

        password,
        redirect: false,
      });

      if (loginRes?.error) {
        router.push("/login");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
        setError(err.message);
        setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 bg-black overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute inset-0 -z-30 animated-gradient opacity-30"></div>
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(100%_100%_at_50%_0%,transparent_60%,rgba(0,0,0,1))]"></div>
      <div className="pointer-events-none absolute inset-0 -z-10 grid-overlay opacity-20"></div>

      <Card className="w-full max-w-md bg-white/[0.03] backdrop-blur-2xl border-white/10 shadow-3xl rounded-[2.5rem] overflow-hidden text-white">
        <CardHeader className="space-y-4 text-center pt-10 px-10">
          <Link href="/" className="flex justify-center mb-2 active:scale-95 transition-transform">
             <Image src="/logo.svg" alt="NINEVENTORY" width={64} height={48} className="h-10 w-auto" />
          </Link>
          <div className="space-y-1">
             <CardTitle className="text-3xl font-black font-heading tracking-tight italic uppercase">Request Access</CardTitle>
             <CardDescription className="text-white/50 font-medium">
               Daftarkan profil identitas baru anda.
             </CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5 px-10">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-2xl text-sm text-center font-bold fade-in">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-white/40 ml-1">Full Name</Label>
              <Input
                id="name"
                placeholder="Budi Santoso"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-black/40 border-white/10 rounded-2xl px-5 py-6 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-white/20 font-bold"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-white/40 ml-1">Network Identity</Label>
              <Input
                id="email"
                type="email"
                placeholder="budi@nineventory.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-black/40 border-white/10 rounded-2xl px-5 py-6 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-white/20 font-bold"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" title="Password" className="text-xs font-black uppercase tracking-widest text-white/40 ml-1">Encryption Protocol</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="bg-black/40 border-white/10 rounded-2xl px-5 py-6 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-white/20 font-bold"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-6 px-10 pb-12 pt-4">
            <Button type="submit" className="w-full h-14 rounded-2xl bg-white text-black font-black uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all shadow-xl disabled:opacity-50" disabled={loading}>
              {loading ? "Registering..." : "Initialize Profile"}
            </Button>
            <div className="text-center text-sm font-medium">
              <span className="text-white/40">Sudah memiliki profil?</span>{" "}
              <Link href="/login" className="text-orange-500 font-bold hover:underline underline-offset-4 ml-1">
                Establish Login
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
