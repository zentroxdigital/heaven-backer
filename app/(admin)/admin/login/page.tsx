"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CakeSlice, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";
import { ApiClientError } from "@/lib/api/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const { signIn, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      const user = await signIn(email, password);
      if (user.role !== "admin" && user.role !== "super_admin") {
        await signOut();
        toast.error("This account does not have staff access");
        return;
      }
      toast.success("Welcome back");
      router.replace("/admin");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof ApiClientError ? error.message : "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f7f3ee] dark:bg-[#0f0a09] lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden bg-[#2c1513] p-12 text-[#fff8f0] lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[520px] w-[520px] rounded-full bg-[#c51f3a]/10" />

        <Link href="/" className="relative flex w-fit items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c51f3a] shadow-[0_16px_35px_-12px_rgba(197,31,58,.85)]"><CakeSlice className="h-5 w-5" /></span>
          <span><span className="block text-sm font-black tracking-[0.2em]">HEAVEN BAKERS</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.26em] text-[#b0a090]">Admin Studio</span></span>
        </Link>

        <div className="relative max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f2bbb4]"><Sparkles className="h-3.5 w-3.5" />Operations workspace</span>
          <h1 className="mt-7 font-serif text-5xl font-semibold leading-[1.04] xl:text-6xl">The heart of your bakery, all in one place.</h1>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#a09888]">Manage the menu, follow every order and understand your store’s rhythm from a workspace made for Heaven Bakers.</p>
        </div>

        <div className="relative flex items-center gap-3 text-xs text-[#807060]"><ShieldCheck className="h-4 w-4 text-emerald-400" />Secure staff access · Heaven Bakers</div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8 lg:min-h-0">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-10 inline-flex items-center gap-2 text-xs font-bold text-muted-foreground transition-colors hover:text-primary lg:hidden"><ArrowLeft className="h-4 w-4" />Back to store</Link>
          <div className="lg:hidden"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><CakeSlice className="h-5 w-5" /></span></div>
          <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[0.22em] text-primary lg:mt-0">Staff portal</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold">Welcome back</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Sign in with your authorized admin account to open the bakery workspace.</p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-5 rounded-[1.65rem] border border-border/70 bg-card p-6 shadow-[0_22px_60px_rgba(64,35,29,.08)] dark:shadow-none sm:p-8">
            <div>
              <Label htmlFor="email" className="text-xs font-bold">Email address</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" autoComplete="email" required placeholder="admin@heavenbakers.com" className="h-12 rounded-xl bg-secondary/40 pl-11" value={email} onChange={(event) => setEmail(event.target.value)} />
              </div>
            </div>
            <div>
              <Label htmlFor="password" className="text-xs font-bold">Password</Label>
              <div className="relative mt-2">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="h-12 rounded-xl bg-secondary/40 pl-11" value={password} onChange={(event) => setPassword(event.target.value)} />
              </div>
            </div>
            <Button type="submit" size="lg" className="h-12 w-full rounded-full shadow-[0_12px_28px_-12px_rgba(197,31,58,.75)]" disabled={loading}>
              {loading ? "Opening workspace..." : <>Sign in to dashboard <ArrowRight className="ml-2 h-4 w-4" /></>}
            </Button>
          </form>

          <p className="mt-6 text-center text-[11px] text-muted-foreground">Protected area for authorized Heaven Bakers staff only.</p>
        </div>
      </section>
    </main>
  );
}
