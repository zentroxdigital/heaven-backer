"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole, Mail, Phone, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";
import { ApiClientError } from "@/lib/api/client";

export default function RegisterPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      const user = await signUp({ name, email, password, phone: phone || undefined });
      toast.success(`Welcome, ${user.name.split(" ")[0]}`);
      router.replace("/account/orders");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof ApiClientError ? error.message : "Unable to create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="luxury-container flex min-h-[70vh] max-w-md items-center py-16 sm:py-24">
      <div className="w-full">
        <p className="section-heading text-center">Join Heaven Bakers</p>
        <h1 className="display-heading mt-3 text-center text-4xl sm:text-5xl">Create your account.</h1>
        <p className="mt-3 text-center text-sm leading-6 text-muted-foreground">Keep every order and its status in one place.</p>

        <form onSubmit={handleSubmit} className="surface-card mt-9 space-y-5 p-6 sm:p-8">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <div className="relative mt-2">
              <UserIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="name" autoComplete="name" required placeholder="Your name" className="h-12 rounded-xl pl-11" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email address</Label>
            <div className="relative mt-2">
              <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="email" type="email" autoComplete="email" required placeholder="you@example.com" className="h-12 rounded-xl pl-11" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div>
            <Label htmlFor="phone">Phone Number (optional)</Label>
            <div className="relative mt-2">
              <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="phone" type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className="h-12 rounded-xl pl-11" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative mt-2">
              <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="password" type="password" autoComplete="new-password" required minLength={8} placeholder="At least 8 characters" className="h-12 rounded-xl pl-11" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>
          <Button type="submit" size="lg" className="brand-button h-12 w-full" disabled={loading}>
            {loading ? "Creating account..." : <>Create Account <ArrowRight className="ml-2 h-4 w-4" /></>}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? <Link href="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
