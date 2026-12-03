import { redirect } from "next/navigation";

// The old /pricing page had stale copy (6 modules, 43 lessons). Pricing now lives on /course.
// Kept as a redirect so old links and YouTube descriptions still work.
export default function PricingPage() {
  redirect("/course#pricing");
}
