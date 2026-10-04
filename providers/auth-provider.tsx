"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { fetchCurrentUser, login, logout, register, type RegisterPayload } from "@/lib/api/auth";
import type { User } from "@/lib/types";

interface AuthContextValue {
  profile: User | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<User>;
  signUp: (payload: RegisterPayload) => Promise<User>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    fetchCurrentUser()
      .then((user) => {
        if (mounted) setProfile(user);
      })
      .catch(() => {
        if (mounted) setProfile(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const user = await login({ email, password });
    setProfile(user);
    return user;
  }, []);

  const signUp = useCallback(async (payload: RegisterPayload) => {
    const user = await register(payload);
    setProfile(user);
    return user;
  }, []);

  const signOut = useCallback(async () => {
    try {
      await logout();
    } finally {
      setProfile(null);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      setProfile(await fetchCurrentUser());
    } catch {
      setProfile(null);
    }
  }, []);

  const value: AuthContextValue = {
    profile,
    loading,
    isAdmin: profile?.role === "admin" || profile?.role === "super_admin",
    signIn,
    signUp,
    signOut,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
