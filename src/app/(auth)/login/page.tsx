"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Apple, Chrome, Github, Loader2 } from "lucide-react";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else {
        router.push(callbackUrl);
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-6 md:p-10 font-sans">
      <div className="w-full max-w-sm md:max-w-4xl">
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="grid md:grid-cols-2 min-h-[600px]">
              {/* Form Side */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex flex-col items-center gap-2 text-center mb-8">
                    <Image src="/assets/images/logo.svg" alt="NINEVENTORY" width={40} height={40} className="mb-2" />
                    <h1 className="text-3xl font-black font-heading italic tracking-tighter text-gray-900">Welcome Back</h1>
                    <p className="text-gray-500 font-medium text-sm">Access the secure inventory protocol</p>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></span>
                      {error}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Identifier</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="operator@nineventory.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all font-medium"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Security Key</Label>
                        <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-600 transition-colors">Forgot Access?</Link>
                      </div>
                      <Input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-12 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-xl shadow-red-600/20 transition-all hover:scale-[1.02] active:scale-95 italic"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Establish Connection"}
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-100"></div>
                    </div>
                    <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">
                      <span className="bg-white px-4 italic">Or Sync via</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <Button variant="outline" type="button" className="h-12 rounded-xl border-gray-100 hover:bg-gray-50 hover:text-black">
                      <Apple className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" type="button" className="h-12 rounded-xl border-gray-100 hover:bg-gray-50 hover:text-black">
                      <Chrome className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" type="button" className="h-12 rounded-xl border-gray-100 hover:bg-gray-50 hover:text-black">
                      <Github className="w-5 h-5" />
                    </Button>
                  </div>

                  <p className="text-center text-[11px] font-black uppercase tracking-widest text-gray-400">
                    New operative? <Link href="/register" className="text-red-600 hover:underline italic">Create Profile</Link>
                  </p>
                </form>
              </div>

              {/* Video Side */}
              <div className="relative hidden md:flex bg-black">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                >
                  <source src="/assets/images/Coin-Falling3.webm" type="video/webm" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/30 to-orange-600/30 backdrop-blur-[2px]" />
                <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                   <div className="space-y-4">
                      <div className="inline-block p-4 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 mb-6">
                         <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-2xl">
                            <Loader2 className="w-6 h-6 text-white animate-pulse" />
                         </div>
                      </div>
                      <h2 className="text-4xl font-black font-heading italic tracking-tighter text-white">Encrypted Core</h2>
                      <p className="text-white/60 font-medium text-lg leading-relaxed">
                        Accessing the next-generation inventory management interface.
                      </p>
                   </div>
                </div>
              </div>
            </div>
          </div>
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-black/40 border-white/10 rounded-2xl px-5 py-6 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all placeholder:text-white/20"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-6 px-10 pb-12 pt-4">
            <Button type="submit" className="w-full h-14 rounded-2xl bg-white text-black font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-xl disabled:opacity-50" disabled={loading}>
              {loading ? "Authenticating..." : "Establish Session"}
            </Button>
            <div className="text-center text-sm font-medium">
              <span className="text-white/40">Belum punya izin akses?</span>{" "}
              <Link href="/register" className="text-red-500 font-bold hover:underline underline-offset-4 ml-1">
                Request Access
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
