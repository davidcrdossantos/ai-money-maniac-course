import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { siteConfig } from "@/lib/site-config";
import { LegalPage } from "@/components/legal-page";
import { BusinessDetails } from "@/components/business-details";

export default function Terms() {
  const email = courseConfig.contactEmail;
  return (
    <LegalPage title="Terms and Conditions">
      <p>
        These terms apply when you use {courseConfig.siteUrl} or buy {courseConfig.productName} (&quot;the course&quot;). The site is
        run by {siteConfig.legal.operator}. By creating an account or buying the course you agree to them.
      </p>

      <h2>Who you are buying from</h2>
      <BusinessDetails />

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

      <h2>Refunds and your right of withdrawal</h2>
      <p>
        There is a {courseConfig.refundDays}-day money-back guarantee. See the <Link href="/refund">Refund Policy</Link>.
      </p>
      <p>
        If you are a consumer in the EU or UK, you also have a legal right to withdraw from the purchase within 14 days without
        giving a reason. The {courseConfig.refundDays}-day guarantee gives you more than this: you can ask for a full refund for{" "}
        {courseConfig.refundDays} days, even after you have started the course. To withdraw or ask for a refund, email{" "}
        <a href={`mailto:${email}`}>{email}</a> with a clear statement that you want to cancel. Your legal rights are not affected by these terms.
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

      <h2>Complaints and disputes</h2>
      <p>
        Please email <a href={`mailto:${email}`}>{email}</a> first, and I will try to sort it out quickly. Consumers can also use the
        Portuguese electronic complaints book, the{" "}
        <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer">Livro de Reclamações</a>.
      </p>
      <p>
        If a dispute is not resolved, consumers can use an alternative dispute resolution body. For online purchases this is the{" "}
        <a href="https://www.cniacc.pt" target="_blank" rel="noopener noreferrer">CNIACC</a> (Centro Nacional de Informação e
        Arbitragem de Conflitos de Consumo). More options are listed on the{" "}
        <a href="https://www.consumidor.gov.pt" target="_blank" rel="noopener noreferrer">Portal do Consumidor</a>.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by Portuguese law. If you are a consumer living elsewhere, you keep the protection of the mandatory
        consumer laws of your country.
      </p>

      <h2>Changes</h2>
      <p>These terms may be updated. The version in force when you bought the course applies to that purchase.</p>

      <h2>Contact</h2>
      <p><a href={`mailto:${email}`}>{email}</a></p>
    </LegalPage>
  );
}
