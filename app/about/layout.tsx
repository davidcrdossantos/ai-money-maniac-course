import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About David",
  description:
    "David dos Santos is a growth marketer who tests what you can actually build and sell with AI, showing real costs, fixes and prices.",
  alternates: { canonical: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
