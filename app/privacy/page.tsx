import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { siteConfig } from "@/lib/site-config";
import { LegalPage } from "@/components/legal-page";

export default function Privacy() {
  const { legal } = siteConfig;
  const email = courseConfig.contactEmail;
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what personal data {courseConfig.siteName} collects when you use {courseConfig.siteUrl}, why, who it is
        shared with and what your rights are. The site is run by {legal.operator}, based in {legal.country}, who is the data
        controller. Questions go to <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>What I collect</h2>
      <ul>
        <li>
          <strong>Email sign-ups (free kit and course waitlist):</strong> your first name, email address, which list you joined,
          the page and form you used, and where you came from (see attribution below).
        </li>
        <li>
          <strong>Course account:</strong> your name, email address and a scrambled (hashed) password. If you sign in with Google,
          I receive your name, email address and profile picture from Google.
        </li>
        <li>
          <strong>Purchases:</strong> the amount, currency, date and status of your payment. Card details are handled by Stripe and
          never reach this site.
        </li>
        <li>
          <strong>Course progress:</strong> which lessons you have completed, so the course can track your progress.
        </li>
        <li>
          <strong>Attribution:</strong> if you arrive through a tagged link (for example from a YouTube video description), the
          link&apos;s campaign tags (utm_source, utm_medium, utm_campaign, utm_content, utm_term) and the page you landed on. These
          are saved with your sign-up, account or purchase so I can see which videos are useful.
        </li>
        <li>
          <strong>Contact form messages:</strong> your name, email address and message.
        </li>
        <li>
          <strong>Analytics:</strong> pages visited, device and browser type, approximate location and similar usage data, through
          Google Analytics. Analytics cookies are only set if you accept them. See the <Link href="/cookies">Cookie Policy</Link>.
        </li>
      </ul>

      <h2>Why I use it, and the legal basis</h2>
      <ul>
        <li><strong>To deliver the course you bought</strong> (account, purchase, progress): performance of a contract.</li>
        <li><strong>To send the free kit and emails you signed up for:</strong> your consent. You can unsubscribe from any email at any time.</li>
        <li><strong>To measure site usage with analytics cookies:</strong> your consent, given through the cookie banner.</li>
        <li>
          <strong>To see which videos and pages lead to sign-ups and purchases (attribution), keep the site secure and prevent spam:</strong>{" "}
          legitimate interests in running and improving the site.
        </li>
        <li><strong>To keep payment and tax records:</strong> legal obligation.</li>
        <li><strong>To reply to your messages:</strong> legitimate interests, or steps before a contract if you are asking about buying.</li>
      </ul>

      <h2>Who I share it with</h2>
      <p>I don&apos;t sell your data. I use these service providers to run the site, and they only process data on my instructions:</p>
      <ul>
        <li><strong>Stripe:</strong> payment processing.</li>
        <li><strong>Google:</strong> Google Analytics (with consent) and Google sign-in (if you use it).</li>
        <li><strong>Vercel:</strong> website hosting.</li>
        <li><strong>Neon:</strong> database hosting for accounts, purchases and course progress.</li>
        <li><strong>{legal.emailProviderName.charAt(0).toUpperCase() + legal.emailProviderName.slice(1)}:</strong> storing the email list and sending emails, sometimes through an automation tool such as Make.</li>
        <li><strong>YouTube:</strong> embedded videos use YouTube&apos;s privacy-enhanced mode, which sets no cookies until you press play.</li>
      </ul>
      <p>
        Some of these providers process data outside the European Economic Area, mainly in the United States. Where they do, transfers
        are covered by the EU-US Data Privacy Framework or the European Commission&apos;s Standard Contractual Clauses.
      </p>

      <h2>How long I keep it</h2>
      <ul>
        <li><strong>Email list:</strong> until you unsubscribe, or after a long period with no engagement.</li>
        <li><strong>Course account and progress:</strong> while your account is open. Ask me to delete it at any time.</li>
        <li><strong>Purchase records:</strong> as long as tax and accounting law requires.</li>
        <li><strong>Analytics data:</strong> up to 14 months in Google Analytics.</li>
        <li><strong>Contact messages:</strong> as long as needed to deal with your message.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask to access, correct, delete or export your personal data, object to or restrict how it is used, and withdraw consent
        at any time (this does not affect anything done before you withdrew it). Email <a href={`mailto:${email}`}>{email}</a>. You
        can also complain to a data protection authority, such as {legal.supervisoryAuthority}, or the one where you live.
      </p>

      <h2>Children</h2>
      <p>The site and course are not aimed at children under 16, and I don&apos;t knowingly collect their data.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version will be posted here with a new date.</p>
    </LegalPage>
  );
}
