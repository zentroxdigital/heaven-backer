import { BRANCH_OUTLETS, type BranchOutlet } from "@/lib/data/branches";
import { MapPin, Phone } from "lucide-react";

export default function Branch() {
  return (
    <main className="site-container py-14 sm:py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
          Heaven Bakers · Heaven in Every Bite
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Outlet Directory
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Visit your nearest showroom or call directly to place an order.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BRANCH_OUTLETS.map((outlet: BranchOutlet) => (
          <div
            key={outlet.id}
            className="rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600">
              <MapPin className="h-4 w-4" />
              <span>{outlet.outletLabel}</span>
            </div>

            <h2 className="mt-3 text-xl font-extrabold text-foreground">
              {outlet.branch}
            </h2>

            <a
              href={outlet.telHref}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone className="h-4 w-4 text-amber-600" />
              <span>{outlet.phone}</span>
            </a>
          </div>
        ))}
      </div>
    </main>
  )
}
