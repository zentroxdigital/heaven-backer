import { ProductForm } from "@/components/admin/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";

export default function NewProductPage() {
  return (
    <div className="space-y-7">
      <AdminPageHeader eyebrow="Catalog / New item" title="Add a new bake" description="Build a complete storefront listing with imagery, bakery options, pricing and availability." action={<Button asChild variant="outline" className="h-10 rounded-full"><Link href="/admin/products"><ArrowLeft className="mr-2 h-4 w-4" />Back to catalog</Link></Button>} />
      <ProductForm />
    </div>
  );
}
