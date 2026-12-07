// app/policies/page.tsx
import type { Metadata } from "next";
import { storeConfig } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "Delivery & Returns",
  description: "Delivery, return, and exchange information for " + storeConfig.name + ".",
};

import PolicyPageClient from "./policy-client";

export default function PoliciesPage() {
  return <PolicyPageClient />;
}
