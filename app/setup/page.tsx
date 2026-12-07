import Link from "next/link";
import { getSetupIssues } from "@/scripts/setup-config.cjs";
import { storeConfig } from "@/lib/store-config";

export const dynamic = "force-dynamic";

export default function SetupPage() {
  const issues = getSetupIssues();
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 text-[#40332f] sm:px-6 sm:py-12">
      <section className="overflow-hidden rounded-[2rem] border border-[#eadbd2] bg-[#fffaf6] shadow-sm">
        <div className="border-b border-[#eadbd2] bg-[#f5e9e1] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9b5f50]">{storeConfig.name} · Store setup</p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl">Your store is taking shape.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#76635c]">The storefront is ready. Connect the database to manage products, customer accounts, and orders.</p>
        </div>
        <div className="space-y-6 p-6 sm:p-8">
          {issues.length ? (
            <div className="rounded-2xl border border-[#e8c9ba] bg-[#fbf1eb] p-4">
              <h2 className="font-semibold text-[#70483e]">What needs attention</h2>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-[#705b53]">
                {issues.map((issue) => <li key={issue.key}>{issue.message}</li>)}
              </ul>
            </div>
          ) : (
            <p className="rounded-2xl bg-[#f2e9e3] p-4 text-sm text-[#705b53]">Required settings are present. Run the database check below.</p>
          )}
          <ol className="list-decimal space-y-5 pl-5 text-sm leading-7 text-[#705b53]">
            <li>
              <h2 className="font-semibold text-[#493732]">Check the private .env file</h2>
              <p>Make sure <code>DATABASE_URL</code> and <code>DIRECT_URL</code> use the same Supabase project and its current database password. Keep this file private.</p>
            </li>
            <li>
              <h2 className="font-semibold text-[#493732]">Create the store tables</h2>
              <p>Run these commands from the AJ Pureskin Studio project folder in PowerShell:</p>
              <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#493732] p-4 text-xs leading-7 text-white"><code>{"npm.cmd run db:setup\nnpm.cmd run doctor\nnpm.cmd run dev"}</code></pre>
            </li>
            <li>
              <h2 className="font-semibold text-[#493732]">Add your real products</h2>
              <p>After the database connects, create your account, make it the store administrator, then add product photos, descriptions, and prices in the admin area.</p>
            </li>
          </ol>
          <Link href="/" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#70483e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#56382f]">Preview the storefront</Link>
          <p className="text-xs leading-6 text-[#8a7770]">If setup fails, share the error text only. Do not share passwords or API keys.</p>
        </div>
      </section>
    </main>
  );
}
