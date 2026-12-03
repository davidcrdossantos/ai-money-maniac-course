import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About David",
  description:
    "I'm David, a growth marketer who tests what you can actually build and sell with AI, with the real costs, fixes and prices. Sponsorships always labeled.",
  alternates: { canonical: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
