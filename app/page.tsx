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
        <section className="rounded-[2rem] border border-[#f1d9e5] bg-[#fffafd] p-6 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#a83f79]">Welcome to the studio</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-[#43283a] sm:text-4xl">Your skincare edit is taking shape.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#806b7a]">The storefront design is ready. The product collection and checkout will appear after the store database is connected and your products are added.</p>
          <Link href="/setup" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#a83f79] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#872e62]">Finish store setup</Link>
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
        className="rounded-3xl border border-[#f1d9e5] bg-[#fffafd]/90 p-5 shadow-sm backdrop-blur sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase text-[#a83f79]">
              A calm, simple way to shop
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-[#43283a]">
              From discovery to delivery
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm text-[#806b7a]">
            Clear product details, an easy checkout, and order updates from the studio.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Step 1 */}
          <div className="group rounded-2xl border border-[#f1d9e5] bg-white/75 p-4 sm:p-5 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[#e5b8ce] hover:shadow-md">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fbeaf2] text-[#a83f79] text-lg">
                <FaSearch />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#a83f79]">
                  1 · Explore the collection
                </p>
                <h3 className="text-sm font-semibold text-[#43283a]">
                  Find your everyday favourites
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#705c6b]">
              Browse skincare and self-care products, with the details you need to choose what suits your routine.
            </p>
          </div>

          {/* Step 2 */}
          <div className="group rounded-2xl border border-[#f1d9e5] bg-white/75 p-4 sm:p-5 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[#e5b8ce] hover:shadow-md">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fbeaf2] text-[#a83f79] text-lg">
                <FaBoxOpen />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#a83f79]">
                  2 · Order & payment
                </p>
                <h3 className="text-sm font-semibold text-[#43283a]">
                  Choose how to pay
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#705c6b]">
              Add your favourites to the bag, share your delivery details, and choose from the payment options shown at checkout.
            </p>
          </div>

          {/* Step 3 */}
          <div className="group rounded-2xl border border-[#f1d9e5] bg-white/75 p-4 sm:p-5 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[#e5b8ce] hover:shadow-md">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fbeaf2] text-[#a83f79] text-lg">
                <FaTruck />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#a83f79]">
                  3 · Delivery & support
                </p>
                <h3 className="text-sm font-semibold text-[#43283a]">
                  Here when you need us
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#705c6b]">
              Need help with a product or order? Reach the studio through the contact page.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1d9e5] pt-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#705c6b]">
            <MdOutlinePayment className="h-4 w-4 text-[#a83f79]" />
            <span>Cash on Delivery is available across Pakistan, with EasyPaisa at checkout.</span>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1 rounded-full border border-[#f0d8e4] bg-white/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#593c50] shadow-sm backdrop-blur transition-all duration-150 hover:bg-[#fff5fa] hover:shadow-md active:scale-[0.98]"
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
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fbeaf2] text-[#a83f79] text-lg">
              <HiSparkles />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#43283a]">
                Featured products
              </h2>
              <p className="text-[11px] sm:text-xs text-[#806b7a]">
                Hand-picked items we recommend starting with.
              </p>
            </div>
          </div>

          <Link
            href="/products"
            className="text-xs sm:text-sm font-medium text-[#7a526d] hover:text-[#a83f79] hover:underline"
          >
            View all products
          </Link>
        </div>

        {featuredPlain.length === 0 ? (
          <p className="text-sm text-[#806b7a]">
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
            <h2 className="text-lg sm:text-xl font-bold text-[#43283a]">
              Latest arrivals
            </h2>
            <p className="text-[11px] sm:text-xs text-[#806b7a]">
              Recently added products - see what&apos;s new in the store.
            </p>
          </div>
          <Link
            href="/products"
            className="text-xs sm:text-sm font-medium text-[#7a526d] hover:text-[#a83f79] hover:underline"
          >
            Browse full catalog
          </Link>
        </div>

        {latestPlain.length === 0 ? (
          <p className="text-sm text-[#806b7a]">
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
