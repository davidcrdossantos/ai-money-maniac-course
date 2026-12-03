import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { BusinessDetails } from "@/components/business-details";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: "Who runs aimoneymaniac.com, how to complain and the consumer dispute resolution bodies.",
  alternates: { canonical: "/legal-notice" },
};

// Mandatory business information for an online seller in Portugal (DL 7/2004, DL 156/2005, Lei 144/2015)
export default function LegalNoticePage() {
  return (
    <LegalPage title="Legal Notice">
      <h2>Who runs this website</h2>
      <BusinessDetails />

      <h2>Complaints book (Livro de Reclamações)</h2>
      <p>
        You can make an official complaint through the Portuguese electronic complaints book at{" "}
        <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer">www.livroreclamacoes.pt</a>.
        Emailing me first is usually the quickest way to sort things out.
      </p>

      <h2>Alternative dispute resolution</h2>
      <p>
        If a consumer dispute can&apos;t be resolved directly, you can contact an alternative dispute resolution (RAL) body. For
        online purchases this is the{" "}
        <a href="https://www.cniacc.pt" target="_blank" rel="noopener noreferrer">CNIACC</a> (Centro Nacional de Informação e
        Arbitragem de Conflitos de Consumo). The full list of approved bodies is on the{" "}
        <a href="https://www.consumidor.gov.pt" target="_blank" rel="noopener noreferrer">Portal do Consumidor</a>.
      </p>

      <h2>Other legal pages</h2>
      <ul>
        <li><Link href="/terms">Terms and Conditions</Link></li>
        <li><Link href="/privacy">Privacy Policy</Link></li>
        <li><Link href="/cookies">Cookie Policy</Link></li>
        <li><Link href="/refund">Refund Policy</Link></li>
        <li><Link href="/earnings-disclaimer">Earnings Disclaimer</Link></li>
        <li><Link href="/affiliate-disclosure">Affiliate Disclosure</Link></li>
      </ul>
    </LegalPage>
  );
}
