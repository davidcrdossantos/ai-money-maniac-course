import type { Metadata } from "next";
import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { LegalPage } from "@/components/legal-page";
import { CookieSettingsLink } from "@/components/cookie-consent";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies aimoneymaniac.com uses, what they do and how to change your choice.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy">
      <p>
        Cookies are small files a website stores in your browser. This page lists the ones {courseConfig.siteName} uses. Analytics
        cookies stay off unless you accept them in the cookie banner.
      </p>
      <p>
        <CookieSettingsLink className="font-semibold text-green-400 underline hover:text-green-300" /> to change your choice at any time.
      </p>

      <h2>Essential (always on)</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>What it does</th><th>How long</th></tr>
        </thead>
        <tbody>
          <tr><td>next-auth.session-token</td><td>Keeps you logged in to the course</td><td>30 days</td></tr>
          <tr><td>next-auth.csrf-token, next-auth.callback-url, next-auth.state, next-auth.pkce.code_verifier</td><td>Security and sign-in, including Google sign-in</td><td>Session, or up to 15 minutes</td></tr>
          <tr><td>aimm_consent (stored in your browser, not a cookie)</td><td>Remembers your cookie choice</td><td>Until you clear it</td></tr>
        </tbody>
      </table>

      <h2>Attribution</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>What it does</th><th>How long</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>aimm_utm_first, aimm_utm_last</td>
            <td>Remember the campaign tags of the link you arrived from (for example which YouTube video), so a sign-up or purchase can be credited to it.</td>
            <td>Until you close your browser. 90 days if you accept analytics cookies.</td>
          </tr>
        </tbody>
      </table>

      <h2>Analytics (only with your consent)</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>What it does</th><th>How long</th></tr>
        </thead>
        <tbody>
          <tr><td>_ga, _ga_*</td><td>Google Analytics. Counts visits and shows which pages and videos people come from.</td><td>Up to 2 years</td></tr>
        </tbody>
      </table>
      <p>
        If you don&apos;t accept, Google Analytics runs in consent mode: it sets no cookies and only receives basic, cookieless signals
        (for example that a page was viewed).
      </p>

      <h2>Third parties</h2>
      <ul>
        <li><strong>Stripe</strong> sets its own cookies on its checkout page to process payments and prevent fraud.</li>
        <li><strong>Google</strong> sets its own cookies if you use Google sign-in.</li>
        <li><strong>YouTube</strong> videos are embedded in privacy-enhanced mode and set no cookies until you press play.</li>
      </ul>

      <h2>More information</h2>
      <p>
        See the <Link href="/privacy">Privacy Policy</Link>, or email <a href={`mailto:${courseConfig.contactEmail}`}>{courseConfig.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
