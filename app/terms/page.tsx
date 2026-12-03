import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { siteConfig } from "@/lib/site-config";
import { LegalPage } from "@/components/legal-page";

export default function Terms() {
  const email = courseConfig.contactEmail;
  return (
    <LegalPage title="Terms and Conditions">
      <p>
        These terms apply when you use {courseConfig.siteUrl} or buy {courseConfig.productName} (&quot;the course&quot;). The site is
        run by {siteConfig.legal.operator}. By creating an account or buying the course you agree to them.
      </p>

      <h2>Payment</h2>
      <p>
        Payment is a one-time charge processed securely by Stripe. Prices are in US dollars. The price shown at checkout is the price you
        pay. Your bank may add currency conversion fees.
      </p>

      <h2>Access</h2>
      <p>
        After payment you get personal, lifetime access to the course for as long as it is offered, including future curriculum
        updates. Your account is for you only. You may not share your login, or copy, resell or redistribute course content.
      </p>

      <h2>Refunds</h2>
      <p>
        There is a {courseConfig.refundDays}-day money-back guarantee. See the <Link href="/refund">Refund Policy</Link>. If you are a
        consumer in the EU or UK, this is in addition to your legal rights, and it is longer than the statutory withdrawal period.
      </p>

      <h2>Free resources and emails</h2>
      <p>
        The free kit and emails are provided as they are, for your own use. You can unsubscribe at any time with the link in each email.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Course content, the free kit and site content belong to {courseConfig.siteName}. You may use the knowledge, prompts and templates
        in your own work and for your own clients. You may not republish or sell the materials themselves.
      </p>

      <h2>No income guarantee</h2>
      <p>
        {courseConfig.earningsDisclaimer} See the <Link href="/earnings-disclaimer">Earnings Disclaimer</Link>.
      </p>

      <h2>Third-party tools</h2>
      <p>
        The course and site refer to third-party AI tools. Their features, prices and terms are set by those companies and can change.
        Some links are affiliate links. See the <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
      </p>

      <h2>Liability</h2>
      <p>
        Nothing in these terms limits liability that cannot be limited by law. Otherwise, liability for any claim relating to the course
        is limited to the amount you paid for it.
      </p>

      <h2>Changes</h2>
      <p>These terms may be updated. The version in force when you bought the course applies to that purchase.</p>

      <h2>Contact</h2>
      <p><a href={`mailto:${email}`}>{email}</a></p>
    </LegalPage>
  );
}
