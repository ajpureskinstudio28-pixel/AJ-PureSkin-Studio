import Image from "next/image";
import Link from "next/link";
import { FaBoxOpen, FaTruck, FaRegHeart } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { storeConfig } from "@/lib/store-config";

const benefits = [
  { title: "Thoughtful essentials", description: "A considered edit for everyday skincare and self-care.", icon: FaRegHeart },
  { title: "Simple checkout", description: "Clear product details and an easy path to order.", icon: FaBoxOpen },
  { title: "Careful delivery", description: "Cash on Delivery is available across Pakistan.", icon: FaTruck },
];

export function Hero() {
  return (
    <section className="store-hero overflow-hidden rounded-[2rem] border border-[#f1d9e5] bg-[#fff5fa]">
      <div className="store-hero-grid grid items-center gap-7 p-5 sm:gap-10 sm:p-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)] lg:p-12">
        <div className="store-hero-copy min-w-0 text-center lg:text-left">
          <p className="store-hero-badge inline-flex max-w-full items-center gap-2 rounded-full border border-[#f0d1e0] bg-white/85 px-4 py-2 text-xs font-semibold leading-relaxed text-[#71576b]">
            <HiOutlineShoppingBag className="h-4 w-4 shrink-0 text-[#a83f79]" />
            <span>Skincare · Self-care · {storeConfig.name}</span>
          </p>
          <h1 className="store-hero-title mx-auto mt-5 max-w-2xl font-serif text-4xl leading-[1.08] tracking-tight text-[#43283a] sm:text-5xl lg:mx-0 lg:text-6xl">
            Make room for a <span className="text-[#bd4e8f]">softer ritual.</span>
          </h1>
          <p className="store-hero-description mx-auto mt-5 max-w-lg text-sm leading-7 text-[#705c6b] sm:text-base lg:mx-0">
            A thoughtful space for skincare and everyday self-care. Explore the collection, find your favourites, and make your routine your own.
          </p>
          <div className="store-hero-actions mt-6 flex flex-col justify-center gap-3 min-[400px]:flex-row lg:justify-start">
            <Link href="/products" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#a83f79] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#872e62]">
              <FaBoxOpen className="h-4 w-4 shrink-0" /> Explore the collection
            </Link>
            <Link href="/about" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#e3b8ce] bg-white/85 px-6 py-3 text-sm font-semibold text-[#593c50] transition hover:bg-white">
              Our studio
            </Link>
          </div>
        </div>
        <div className="store-hero-image mx-auto w-full max-w-[340px] sm:max-w-md lg:max-w-lg">
          <div className="store-hero-image-frame relative aspect-square overflow-hidden rounded-[1.75rem] border border-white/90 bg-[#f8e8f1] shadow-[0_24px_70px_rgba(145,62,112,.14)]">
            <Image src="/hero-skincare.svg" alt="Illustration of skincare containers and botanical leaves" fill priority sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" />
          </div>
        </div>
      </div>
      <div className="store-hero-benefits grid gap-4 border-t border-[#f1d9e5] bg-[#fffafd]/90 p-5 sm:grid-cols-3 sm:p-6 lg:px-12">
        {benefits.map(({ title, description, icon: Icon }) => (
          <div key={title} className="flex min-w-0 items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fbeaf2] text-[#a83f79]"><Icon className="h-4 w-4" /></span>
            <div><h2 className="text-sm font-semibold text-[#593c50]">{title}</h2><p className="mt-1 text-xs leading-5 text-[#806b7a]">{description}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
