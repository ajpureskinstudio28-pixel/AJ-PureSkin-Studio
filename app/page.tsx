// Modified for the independent student store template.
/* eslint-disable @typescript-eslint/no-explicit-any */
// app/page.tsx
import { prisma } from "@/lib/prisma";
import { Hero } from "./components/hero";
import { ProductsGrid } from "./components/products-grid";
import Link from "next/link";
import { FaSearch, FaBoxOpen, FaTruck } from "react-icons/fa";
import { MdOutlinePayment } from "react-icons/md";
import { HiSparkles } from "react-icons/hi2";
import { getSetupIssues } from "@/scripts/setup-config.cjs";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  if (getSetupIssues().length) {
    return (
      <main className="space-y-8">
        <Hero />
        <section className="rounded-[2rem] border border-[#eadbd2] bg-[#fffaf6] p-6 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#a76655]">Welcome to the studio</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-[#40332f] sm:text-4xl">Your skincare edit is taking shape.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#76635c]">The storefront design is ready. The product collection and checkout will appear after the store database is connected and your products are added.</p>
          <Link href="/setup" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#70483e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#56382f]">Finish store setup</Link>
        </section>
      </main>
    );
  }

  const [featured, latest] = await Promise.all([
    prisma.product.findMany({
      where: { isFeatured: true },
      include: { images: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.product.findMany({
      include: { images: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  const mapToPlain = (list: any[]) =>
    list.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      price: p.price,
      stock: p.stock,
      isFeatured: p.isFeatured,
      tags: p.tags ?? [],
      images: p.images.map((img: any) => ({ id: img.id, url: img.url })),
    }));

  const featuredPlain = mapToPlain(featured);
  const latestPlain = mapToPlain(latest);

  return (
    <main className="space-y-10">
      {/* HERO SECTION */}
      <Hero />

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="rounded-3xl border border-slate-200/70 bg-white/70 p-5 shadow-sm backdrop-blur sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase text-emerald-700">
              A calm, simple way to shop
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              From discovery to delivery
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm text-slate-500">
            Clear product details, an easy checkout, and order updates from the studio.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Step 1 */}
          <div className="group rounded-2xl border border-slate-200/70 bg-white/60 p-4 sm:p-5 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/5 text-slate-900 text-lg">
                <FaSearch />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-emerald-700">
                  1 · Explore the collection
                </p>
                <h3 className="text-sm font-semibold text-slate-900">
                  Find your everyday favourites
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Browse skincare and self-care products, with the details you need to choose what suits your routine.
            </p>
          </div>

          {/* Step 2 */}
          <div className="group rounded-2xl border border-slate-200/70 bg-white/60 p-4 sm:p-5 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/5 text-slate-900 text-lg">
                <FaBoxOpen />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-emerald-700">
                  2 · Order & payment
                </p>
                <h3 className="text-sm font-semibold text-slate-900">
                  Choose how to pay
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Add your favourites to the bag, share your delivery details, and choose from the payment options shown at checkout.
            </p>
          </div>

          {/* Step 3 */}
          <div className="group rounded-2xl border border-slate-200/70 bg-white/60 p-4 sm:p-5 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/5 text-slate-900 text-lg">
                <FaTruck />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-emerald-700">
                  3 · Delivery & support
                </p>
                <h3 className="text-sm font-semibold text-slate-900">
                  Here when you need us
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Need help with a product or order? Reach the studio through the contact page.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 pt-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <MdOutlinePayment className="h-4 w-4 text-emerald-700" />
            <span>Cash on Delivery available across Pakistan.</span>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/60 px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-900 shadow-sm backdrop-blur transition-all duration-150 hover:bg-white hover:shadow-md active:scale-[0.98]"
          >
            <HiSparkles className="h-4 w-4" />
            <span>Start browsing products</span>
          </Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/5 text-slate-900 text-lg">
              <HiSparkles />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Featured products
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500">
                Hand-picked items we recommend starting with.
              </p>
            </div>
          </div>

          <Link
            href="/products"
            className="text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline"
          >
            View all products
          </Link>
        </div>

        {featuredPlain.length === 0 ? (
          <p className="text-sm text-slate-500">
              Our first featured products will appear here soon.
          </p>
        ) : (
          <ProductsGrid
            products={featuredPlain}
            title="Featured products"
            showCategories={false}
          />
        )}
      </section>

      {/* LATEST PRODUCTS */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Latest arrivals
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500">
              Recently added products - see what&apos;s new in the store.
            </p>
          </div>
          <Link
            href="/products"
            className="text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline"
          >
            Browse full catalog
          </Link>
        </div>

        {latestPlain.length === 0 ? (
          <p className="text-sm text-slate-500">
                New arrivals will appear here as the collection grows.
          </p>
        ) : (
          <ProductsGrid
            products={latestPlain}
            title="Latest arrivals"
            showCategories={false}
          />
        )}
      </section>
    </main>
  );
}
