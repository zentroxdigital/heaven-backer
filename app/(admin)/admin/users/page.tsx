"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Search, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchUsers, updateUserRole } from "@/lib/api/users";
import { formatDate } from "@/lib/utils";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useAuth } from "@/providers/auth-provider";
import type { UserRole } from "@/lib/types";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";

const ROLE_VARIANT: Record<UserRole, "default" | "secondary" | "outline"> = {
  super_admin: "default",
  admin: "secondary",
  customer: "outline",
};

export default function AdminUsersPage() {
  const queryClient = useQueryClient();
  const { profile } = useAuth();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 400);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "users", debouncedSearch],
    queryFn: () => fetchUsers({ search: debouncedSearch, limit: 50 }),
  });

  async function handleRoleChange(userId: string, role: UserRole) {
    try {
      await updateUserRole(userId, role);
      toast.success("Role updated");
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update role");
    }
  }

  const isSuperAdmin = profile?.role === "super_admin";

  return (
    <div className="space-y-7">
      <AdminPageHeader eyebrow="People & permissions" title="Customer directory" description="View customer accounts and manage staff access to Heaven Bakers operations." />

      <div className="flex flex-col gap-3 rounded-[1.35rem] border border-border/70 bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by name or email..." className="h-11 rounded-xl border-0 bg-secondary/60 pl-11 shadow-none focus-visible:ring-1 focus-visible:ring-primary" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {isSuperAdmin && <div className="flex items-center gap-2 px-2 text-xs text-muted-foreground"><Users className="h-4 w-4 text-primary" /><span><strong className="text-foreground">{data?.pagination?.total ?? 0}</strong> people</span></div>}
      </div>

      {!isSuperAdmin && (
        <div className="flex items-start gap-3 rounded-[1.35rem] border border-amber-200 bg-amber-50 p-4 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" /><div><p className="text-sm font-bold">Restricted access</p><p className="mt-1 text-xs opacity-75">Only Super Admins can view and manage user roles.</p></div></div>
      )}

      {isSuperAdmin && (
        <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-[0_10px_35px_rgba(64,35,29,.04)]">
          <div className="overflow-x-auto px-2 pb-2 sm:px-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i} className="border-border/50">
                    <TableCell colSpan={5}>
                      <Skeleton className="h-10 w-full" />
                    </TableCell>
                  </TableRow>
                ))
              ) : data?.data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-40 text-center text-muted-foreground">
                    <Users className="mx-auto mb-3 h-7 w-7 text-primary/50" />No users found.
                  </TableCell>
                </TableRow>
              ) : (
                data?.data.map((user) => (
                  <TableRow key={user._id} className="border-border/50">
                    <TableCell><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-[10px] font-black text-primary">{user.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</span><span className="font-bold">{user.name}</span></div></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.phone || "—"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                    <TableCell>
                      {user._id === profile?._id ? (
                        <Badge variant={ROLE_VARIANT[user.role]} className="capitalize">
                          {user.role.replace("_", " ")}
                        </Badge>
                      ) : (
                        <Select value={user.role} onValueChange={(v) => handleRoleChange(user._id, v as UserRole)}>
                          <SelectTrigger className="h-9 w-40 rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="customer">Customer</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="super_admin">Super Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          </div>
        </div>
      )}
    </div>
  );
}
