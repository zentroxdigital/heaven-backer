"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  AlertTriangle,
  ArrowRight,
  CircleDollarSign,
  FolderPlus,
  PackagePlus,
  ShoppingBag,
  Sparkles,
  Users2,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchDashboardStats, fetchSalesAnalytics } from "@/lib/api/orders";
import { formatBDT, formatDate } from "@/lib/utils";

const QUICK_ACTIONS = [
  { label: "Add a new bake", caption: "Create a product listing", href: "/admin/products/new", icon: PackagePlus },
  { label: "Review orders", caption: "Update fulfilment status", href: "/admin/orders", icon: ShoppingBag },
  { label: "Build a collection", caption: "Organize your bakery menu", href: "/admin/categories", icon: FolderPlus },
] as const;

export default function AdminDashboardPage() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["admin", "dashboard-stats"],
    queryFn: fetchDashboardStats,
  });
  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ["admin", "sales-analytics"],
    queryFn: fetchSalesAnalytics,
  });

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Bakery command center"
        title="Store overview"
        description="A clear view of today’s bakery activity, customer demand and sales performance."
        action={
          <Button asChild className="h-11 w-full rounded-full px-5 shadow-[0_10px_25px_-10px_rgba(180,140,0,.5)] sm:w-auto">
            <Link href="/admin/products/new"><PackagePlus className="mr-2 h-4 w-4" />Add product</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsLoading || !stats ? (
          Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-36 rounded-[1.4rem]" />)
        ) : (
          <>
            <StatCard label="Total revenue" value={formatBDT(stats.totalRevenue)} icon={CircleDollarSign} hint="All completed store orders" tone="gold" />
            <StatCard label="Total orders" value={stats.totalOrders} icon={ShoppingBag} hint="Orders placed to date" tone="amber" />
            <StatCard label="Low stock" value={stats.lowStockItems} icon={AlertTriangle} hint="Products needing attention" tone="plum" />
            <StatCard label="Active customers" value={stats.activeCustomers} icon={Users2} hint="Your growing community" tone="green" />
          </>
        )}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,.7fr)]">
        <section className="overflow-hidden rounded-[1.6rem] border border-border/70 bg-card shadow-[0_10px_35px_rgba(0,0,0,.04)] dark:shadow-none">
          <div className="flex flex-col gap-2 border-b border-border/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">Revenue rhythm</p>
              <h2 className="mt-1 font-sans text-xl font-semibold">Sales over the last 30 days</h2>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Live store data
            </span>
          </div>
          <div className="h-[340px] px-2 pb-5 pt-6 sm:px-5">
            {analyticsLoading || !analytics ? (
              <Skeleton className="h-full w-full rounded-2xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="adminRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(48, 96%, 46%)" stopOpacity={0.32} />
                      <stop offset="100%" stopColor="hsl(48, 96%, 46%)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 6" vertical={false} stroke="hsl(var(--border))" opacity={0.8} />
                  <XAxis dataKey="_id" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "14px", boxShadow: "0 12px 35px rgba(0,0,0,.12)", fontSize: "12px" }} formatter={(value: number) => formatBDT(value)} />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(48, 96%, 46%)" strokeWidth={2.5} fill="url(#adminRevenue)" activeDot={{ r: 5, fill: "hsl(48, 96%, 46%)", stroke: "hsl(var(--background))", strokeWidth: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>

        <aside className="rounded-[1.6rem] bg-[#1a1600] p-5 text-[#fff8f0] shadow-[0_18px_45px_rgba(20,18,0,.18)] dark:border dark:border-white/[0.08] sm:p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary"><Sparkles className="h-5 w-5" /></span>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0a090]">Quick actions</p>
          <h2 className="mt-2 font-sans text-2xl font-semibold">Keep the bakery moving.</h2>
          <div className="mt-6 space-y-2">
            {QUICK_ACTIONS.map((action) => (
              <Link key={action.href} href={action.href} className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.045] p-3 transition-colors hover:bg-white/[0.09]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.07] text-primary"><action.icon className="h-[18px] w-[18px]" /></span>
                <span className="min-w-0 flex-1"><span className="block text-xs font-bold">{action.label}</span><span className="mt-0.5 block text-[10px] text-[#807060]">{action.caption}</span></span>
                <ArrowRight className="h-4 w-4 text-[#765652] transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </aside>
      </div>

      <section className="overflow-hidden rounded-[1.6rem] border border-border/70 bg-card shadow-[0_10px_35px_rgba(0,0,0,.04)] dark:shadow-none">
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-5 sm:px-6">
          <div><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">Latest activity</p><h2 className="mt-1 font-sans text-xl font-semibold">Recent orders</h2></div>
          <Link href="/admin/orders" className="group inline-flex items-center gap-2 text-xs font-bold text-primary">View all <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></Link>
        </div>
        <div className="overflow-x-auto px-2 pb-2 sm:px-4">
          <Table>
            <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Order</TableHead><TableHead>Customer</TableHead><TableHead>Date</TableHead><TableHead>Total</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
            <TableBody>
              {stats?.recentOrders.length === 0 && <TableRow><TableCell colSpan={5} className="h-28 text-center text-sm text-muted-foreground">New orders will appear here.</TableCell></TableRow>}
              {stats?.recentOrders.map((order) => (
                <TableRow key={order._id} className="border-border/50">
                  <TableCell className="font-bold"><Link href={`/admin/orders?search=${order.orderId}`} className="text-primary hover:underline">{order.orderId}</Link></TableCell>
                  <TableCell><p className="font-semibold">{order.customer.name}</p></TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(order.createdAt)}</TableCell>
                  <TableCell className="font-bold">{formatBDT(order.totalAmount)}</TableCell>
                  <TableCell><OrderStatusBadge status={order.orderStatus} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  );
}
