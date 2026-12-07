import type { Metadata } from "next";
import { getSetupIssues, siteUrl } from "@/scripts/setup-config.cjs";
import "./globals.css";
import { AuthProvider } from "../app/components/auth-provider";
import { Navbar } from "../app/components/navbar";
import { Footer } from "../app/components/footer";
import { storeConfig } from "@/lib/store-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: storeConfig.name,
    template: "%s | AJ Pureskin Studio",
  },
  description: "Thoughtful skincare and everyday self-care from AJ Pureskin Studio.",
  applicationName: storeConfig.name,
  keywords: [
    "AJ Pureskin Studio",
    "Skincare",
    "Self-care",
    "Beauty",
    "Pakistan",
  ],
  metadataBase: siteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  icons: {
    icon: "/store-logo.svg",
    shortcut: "/store-logo.svg",
  },
  openGraph: {
    title: storeConfig.name,
    description: "Thoughtful skincare and everyday self-care.",
    type: "website",
    siteName: storeConfig.name,
  },
  twitter: {
    card: "summary",
    title: storeConfig.name,
    description: "Thoughtful skincare and everyday self-care.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const setupIssues = getSetupIssues();
  if (setupIssues.some((issue) => issue.key !== "database")) {
    return <html lang="en"><body className="min-h-dvh bg-[#fbf7f3] antialiased">{children}</body></html>;
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col bg-[#fbf7f3] text-[#40332f] antialiased">
        <AuthProvider>
          {/* Sticky Navbar lives outside the main container */}
          <Navbar />

          {/* Page wrapper */}
          <div className="store-shell mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
            {/* Main content */}
            <main className="store-content min-w-0 flex-1 py-5 sm:py-8 lg:py-10">
              {/* soft card-like container */}
              <div className="min-w-0">
                {children}
              </div>
            </main>

            {/* Footer should be outside children so it doesn't repeat per page */}
          </div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
