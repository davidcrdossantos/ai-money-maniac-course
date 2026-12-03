import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Course: AI Income Launchpad",
  description:
    "A 30-day launch sprint inside a 12 to 16 week program. Choose AI Content, AI Services or AI Products and build, price and sell a real AI-powered offer.",
  alternates: { canonical: "/course" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
