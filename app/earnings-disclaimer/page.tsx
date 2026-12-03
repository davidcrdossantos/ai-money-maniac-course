import type { Metadata } from "next";
import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Earnings Disclaimer",
  description: "AI Money Maniac makes no promise that you will earn money. What prices, costs and examples on this site mean.",
  alternates: { canonical: "/earnings-disclaimer" },
};

export default function EarningsDisclaimerPage() {
  return (
    <LegalPage title="Earnings Disclaimer">
      <p>
        <strong>{courseConfig.earningsDisclaimer}</strong>
      </p>

      <h2>No income promise</h2>
      <p>
        {courseConfig.siteName} teaches practical ways to build things with AI tools. Nothing on this site, in the free kit, in emails,
        in videos or in the course is a promise or guarantee that you will earn money, win clients or reach any particular result.
        Most people who learn a new skill do not turn it into significant income, and you may earn nothing.
      </p>

      <h2>What the numbers on this site mean</h2>
      <ul>
        <li>
          <strong>&quot;What I&apos;d charge&quot;:</strong> when I say what I would charge for a build, that is my own pricing judgement
          for that piece of work. It is not a statement of what you will be paid, and it is not a typical result.
        </li>
        <li>
          <strong>Time and cost figures:</strong> these are what one build took me, with my experience and tools at the time. Your time
          and costs may be higher or lower, and tool prices change.
        </li>
        <li>
          <strong>Examples:</strong> any example of a client, sale or result is shown to explain a method. Examples are not typical and
          are not a prediction of your results.
        </li>
      </ul>

      <h2>Your results depend on you</h2>
      <p>
        Any outcome depends on your skills, effort, experience, the time you put in, your market, your offer, how you sell it, and
        factors outside anyone&apos;s control. You are responsible for your own decisions and results.
      </p>

      <h2>Not professional advice</h2>
      <p>
        Content on this site is general education. It is not financial, legal, tax or business advice for your situation. Get advice
        from a qualified professional before making decisions that affect your money or business.
      </p>

      <h2>Tools and third parties</h2>
      <p>
        I review and use third-party AI tools. Their features, prices and terms can change at any time. Some links are affiliate links,
        and some videos are sponsored. See the <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
      </p>

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${courseConfig.contactEmail}`}>{courseConfig.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
