import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "The 30-day money-back guarantee for the AI Money Maniac course and how to request a refund.",
  alternates: { canonical: "/refund" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
