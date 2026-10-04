"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";
import { ApiClientError } from "@/lib/api/client";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      const user = await signIn(email, password);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      const redirectTo = searchParams.get("redirect");
      const isStaff = user.role === "admin" || user.role === "super_admin";
      router.replace(redirectTo || (isStaff ? "/admin" : "/account/orders"));
      router.refresh();
    } catch (error) {
      toast.error(error instanceof ApiClientError ? error.message : "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="luxury-container flex min-h-[70vh] max-w-md items-center py-16 sm:py-24">
      <div className="w-full">
        <p className="section-heading text-center">Welcome back</p>
        <h1 className="display-heading mt-3 text-center text-4xl sm:text-5xl">Sign in to your account.</h1>
        <p className="mt-3 text-center text-sm leading-6 text-muted-foreground">See your past orders and track new ones from one place.</p>

        <form onSubmit={handleSubmit} className="surface-card mt-9 space-y-5 p-6 sm:p-8">
          <div>
            <Label htmlFor="email">Email address</Label>
            <div className="relative mt-2">
              <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="email" type="email" autoComplete="email" required placeholder="you@example.com" className="h-12 rounded-xl pl-11" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative mt-2">
              <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="h-12 rounded-xl pl-11" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>
          <Button type="submit" size="lg" className="brand-button h-12 w-full" disabled={loading}>
            {loading ? "Signing in..." : <>Sign In <ArrowRight className="ml-2 h-4 w-4" /></>}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New to Heaven Bakers? <Link href="/register" className="font-semibold text-primary hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
