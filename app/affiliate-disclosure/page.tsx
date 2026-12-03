import type { Metadata } from "next";
import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How AI Money Maniac uses affiliate links and sponsorships, and how they are labeled.",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage title="Affiliate Disclosure">
      <p>
        {courseConfig.siteName} is funded partly by affiliate commissions and sponsorships. This page explains what that means for you.
      </p>

      <h2>Affiliate links</h2>
      <p>
        Some links on this site, in emails and in video descriptions are affiliate links. If you buy through one, I may earn a
        commission. You pay the same price, and sometimes get a discount the company offers through the link. Affiliate links are
        marked where they appear.
      </p>

      <h2>Sponsorships</h2>
      <p>
        Some videos and pages are paid for by the company whose tool is featured. Sponsored content is always labeled, and I only
        feature tools I&apos;d actually use. On YouTube that means the paid promotion label and a note in the description; on this
        site, a &quot;Sponsored&quot; label at the top of the page.
      </p>

      <h2>The course</h2>
      <p>
        {courseConfig.productName} is my own product. When I mention it, I earn the full price if you buy it.
      </p>

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${courseConfig.contactEmail}`}>{courseConfig.contactEmail}</a>. See also the{" "}
        <Link href="/earnings-disclaimer">Earnings Disclaimer</Link>.
      </p>
    </LegalPage>
  );
}
