import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { storeConfig } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "About the Studio",
  description: "Meet AJ Pureskin Studio, a thoughtful space for skincare and everyday self-care.",
};

const values = [
  { number: "01", title: "A considered edit", text: "A growing collection of skincare and self-care essentials, with clear product details to help you choose." },
  { number: "02", title: "Your routine, your way", text: "Explore at your own pace and choose the products that feel right for your everyday routine." },
  { number: "03", title: "A real point of contact", text: "Questions about a product or order? The studio is here to help through the contact page." },
];

export default function AboutPage() {
  return (
    <main className="space-y-8">
      <section className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-[#eadbd2] bg-[#f5e9e1] p-6 sm:p-10 lg:grid-cols-[1.05fr_.95fr] lg:p-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9b5f50]">A little about us</p>
          <h1 className="mt-4 max-w-xl font-serif text-4xl leading-[1.08] text-[#40332f] sm:text-5xl">A softer space for everyday care.</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#705b53]">
            {storeConfig.name} is a place to explore skincare and self-care essentials, discover products at your own pace, and make a routine that feels personal to you.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/products" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#70483e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#56382f]">Explore the collection</Link>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d9c2b6] bg-white/70 px-6 py-3 text-sm font-semibold text-[#513b35] hover:bg-white">Talk to the studio</Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[1.75rem] border border-white/80 bg-[#f1e4da] shadow-[0_24px_70px_rgba(101,67,53,.14)]">
          <Image src="/hero-skincare.svg" alt="Illustration of skincare containers and botanical leaves" fill sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" />
        </div>
      </section>

      <section className="rounded-[2rem] border border-[#eadbd2] bg-[#fffaf6] p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9b5f50]">Our approach</p>
          <h2 className="mt-3 font-serif text-3xl text-[#40332f] sm:text-4xl">Keep care simple and considered.</h2>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <article key={value.number} className="rounded-2xl border border-[#eee1d9] bg-white p-5">
              <span className="text-xs font-semibold tracking-[.14em] text-[#ad7564]">{value.number}</span>
              <h3 className="mt-3 font-semibold text-[#493732]">{value.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#76635c]">{value.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
