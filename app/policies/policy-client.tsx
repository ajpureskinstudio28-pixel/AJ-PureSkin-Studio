import Link from "next/link";
import { Mail, PackageCheck, RefreshCw } from "lucide-react";
import { storeConfig } from "@/lib/store-config";

const sections = [
  { icon: PackageCheck, title: "Delivery information", text: "Delivery areas, charges, and estimated timelines will be listed here before orders open." },
  { icon: RefreshCw, title: "Returns and exchanges", text: "The store’s return and exchange terms will be published here before checkout is available." },
  { icon: Mail, title: "Need help with an order?", text: "Contact the studio with your order details and we’ll help you find the next step." },
];

export default function PolicyClient() {
  return (
    <main className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-[2rem] border border-[#eadbd2] bg-[#f5e9e1] p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9b5f50]">Customer care</p>
        <h1 className="mt-3 font-serif text-4xl text-[#40332f] sm:text-5xl">Delivery & returns</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#705b53]">
          {storeConfig.name} is getting ready to open. We’ll publish the complete delivery, return, and exchange terms before accepting orders.
        </p>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        {sections.map(({ icon: Icon, title, text }) => (
          <article key={title} className="rounded-2xl border border-[#eadbd2] bg-[#fffaf6] p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f2e4dc] text-[#9b5f50]"><Icon className="h-5 w-5" /></span>
            <h2 className="mt-4 font-semibold text-[#493732]">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#76635c]">{text}</p>
          </article>
        ))}
      </section>
      <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#70483e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#56382f]">Contact the studio</Link>
    </main>
  );
}
