import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock3, ShieldCheck, Truck } from "lucide-react";
import { connectDB } from "@/lib/server/config/db";
import { getProductModel, toProduct, type IProduct } from "@/lib/server/models/Product";
import { ProductGallery } from "@/components/store/ProductGallery";
import { AddToCartPanel } from "@/components/store/AddToCartPanel";
import { ProductGrid } from "@/components/store/ProductGrid";
import type { Product } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

function toPlain(doc: IProduct): Product {
  return JSON.parse(JSON.stringify(doc)) as Product;
}

async function getProduct(slug: string): Promise<Product | null> {
  try {
    await connectDB();
    const Product = getProductModel();
    const doc = await Product.findOne({ slug }).populate("category", "name slug");
    if (!doc) return null;
    return toPlain(toProduct(doc));
  } catch (err) {
    console.error("[ProductDetail] getProduct error:", slug, err);
    return null;
  }
}

async function getRelatedProducts(slug: string): Promise<Product[]> {
  try {
    await connectDB();
    const Product = getProductModel();
    const current = await Product.findOne({ slug });
    if (!current) return [];
    const docs = await Product.find({
      category: current.category,
      _id: { $ne: current._id },
      status: "active",
    }).limit(4).populate("category", "name slug");
    return docs.map((d) => toPlain(toProduct(d)));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.title,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(slug);

  const categoryName = typeof product.category === "object" ? product.category.name : undefined;

  return (
    <div className="site-container py-8 sm:py-12">
      <nav className="mb-7 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground"><Link href="/">Home</Link><ChevronRight className="h-3 w-3" /><Link href="/products">Menu</Link><ChevronRight className="h-3 w-3" /><span className="truncate text-primary">{product.title}</span></nav>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[460px_1fr] lg:gap-10">
        <ProductGallery images={product.images} title={product.title} />

        <div className="surface-card p-6 lg:sticky lg:top-32 lg:self-start lg:p-8">
          {categoryName && <p className="section-label">{categoryName}</p>}
          <h1 className="section-title mt-3 text-3xl sm:text-4xl">{product.title}</h1>
          {product.productCode && (
            <p className="mt-2 text-xs text-muted-foreground">
              Product Code: <code className="rounded bg-secondary/60 px-1.5 py-0.5 font-semibold text-foreground">{product.productCode}</code>
            </p>
          )}

          <div className="mt-5">
            <AddToCartPanel product={product} />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[460px_1fr] lg:gap-10">
        <div className="hidden lg:block" aria-hidden="true" />
        <div>
          <div className="grid grid-cols-3 gap-2">
            {[{ icon: Clock3, label: "Prepared fresh" }, { icon: Truck, label: "Careful delivery" }, { icon: ShieldCheck, label: "Secure order" }].map(({ icon: Icon, label }) => <div key={label} className="rounded-2xl bg-secondary/50 p-3 text-center"><Icon className="mx-auto h-4 w-4 text-primary" /><p className="mt-2 text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{label}</p></div>)}
          </div>

          <div className="surface-card mt-6 p-6 sm:p-8">
            <Accordion type="single" collapsible defaultValue="description">
              <AccordionItem value="description">
                <AccordionTrigger>Description</AccordionTrigger>
                <AccordionContent>{product.description}</AccordionContent>
              </AccordionItem>
              <AccordionItem value="ingredients">
                <AccordionTrigger>Ingredients &amp; Allergen Notice</AccordionTrigger>
                <AccordionContent>
                  Ingredients and allergen information vary by item. Please contact us before ordering if you have
                  any food allergies or dietary requirements.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="storage">
                <AccordionTrigger>Storage &amp; Freshness</AccordionTrigger>
                <AccordionContent>
                  Keep refrigerated when indicated and store in a cool, dry place. For the best taste and texture,
                  enjoy your bakery item as soon as possible after delivery.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-border pt-16">
          <p className="section-label">You May Also Like</p>
          <h2 className="section-title mt-2 text-4xl">More treats you may love</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
