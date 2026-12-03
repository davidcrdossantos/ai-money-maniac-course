import type { Metadata } from "next";
import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How AI Money Maniac uses affiliate links and sponsorships, and how they are labeled.",
  alternates: { canonical: "/affiliate-disclosure" },
};

// [DAVID: check the "Sponsorships" section matches your current sponsor contracts before publishing]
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
        Some videos and pages are paid for by the company whose tool is featured. Sponsored content is always labeled as sponsored, on
        YouTube with the paid promotion label and in the description, and on this site with a &quot;Sponsored&quot; label. Content
        that is not labeled sponsored was not paid for.
      </p>
      <p>
        A sponsor pays for the feature, not the opinion. What I say about a tool is my own view from using it.
      </p>

      <h2>How I choose tools</h2>
      <p>
        I recommend tools I have used myself. An affiliate program or a sponsorship is never the reason a tool appears in a recommendation
        list on its own, and a tool that offers no commission can still be the one I recommend.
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
