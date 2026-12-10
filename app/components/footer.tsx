import { storeConfig } from "@/lib/store-config";
import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

const socials = [
  { label: "Facebook", href: storeConfig.facebook, icon: FaFacebook },
  { label: "Instagram", href: storeConfig.instagram, icon: FaInstagram },
  { label: "TikTok", href: storeConfig.tiktok, icon: FaTiktok },
  { label: "WhatsApp", href: storeConfig.whatsapp ? "https://wa.me/" + storeConfig.whatsapp : "", icon: FaWhatsapp },
].filter((item) => item.href);

export function Footer() {
  return (
    <footer className="mt-12 border-t border-[#eadbd2] bg-[#fffaf6]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_2fr] lg:px-8">
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/aj-pureskin-studio-logo.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-contain" />
            <span className="text-lg font-semibold tracking-tight text-[#43283a]">{storeConfig.name}</span>
          </Link>
          <p className="max-w-sm text-sm leading-6 text-[#806b7a]">
            A thoughtful space for skincare and everyday self-care. Find your routine at your own pace.
          </p>
          {socials.length > 0 && (
            <div className="flex gap-2 pt-1">
              {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={"Visit " + label} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f1d9e5] bg-white text-[#a83f79] transition hover:-translate-y-0.5 hover:bg-[#fff0f7]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h2 className="text-sm font-semibold text-[#43283a]">Explore</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#806b7a]">
              <li><Link href="/products" className="hover:text-[#a83f79]">Shop skincare</Link></li>
              <li><Link href="/cart" className="hover:text-[#a83f79]">Your bag</Link></li>
              <li><Link href="/orders" className="hover:text-[#a83f79]">Order status</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#43283a]">Studio</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#806b7a]">
              <li><Link href="/about" className="hover:text-[#a83f79]">Our story</Link></li>
              <li><Link href="/contact" className="hover:text-[#a83f79]">Contact us</Link></li>
              <li><Link href="/policies" className="hover:text-[#a83f79]">Returns & delivery</Link></li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-sm font-semibold text-[#43283a]">Need a hand?</h2>
            <p className="mt-3 text-sm leading-6 text-[#806b7a]">Questions about a product or order? Send us a note through the contact page.</p>
            <Link href="/contact" className="mt-3 inline-flex rounded-full border border-[#e3b8ce] px-4 py-2 text-sm font-medium text-[#a83f79] hover:bg-[#fff5fa]">Get in touch</Link>
            {storeConfig.email && <a href={"mailto:" + storeConfig.email} className="mt-2 block text-sm text-[#806b7a] hover:text-[#a83f79]">{storeConfig.email}</a>}
          </div>
        </div>
      </div>
      <div className="border-t border-[#f1d9e5]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-[#806b7a] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© {new Date().getFullYear()} {storeConfig.name}. All rights reserved.</p>
          <p>Thoughtful care, every day.</p>
        </div>
      </div>
    </footer>
  );
}
