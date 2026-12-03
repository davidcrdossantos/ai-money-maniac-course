import Link from "next/link";
import { courseConfig } from "@/lib/course-config";
import { getLastUpdatedLabel, siteConfig } from "@/lib/site-config";
import { FooterSignup } from "@/components/footer-signup";
import { CookieSettingsLink } from "@/components/cookie-consent";

// The one site footer (rendered by app/layout.tsx). The free kit comes first; the course link sits below it.
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-950 border-t border-gray-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <FooterSignup />

        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href="/" className="text-white font-bold text-lg hover:text-green-400 transition-colors">
              AI Money <span className="text-green-400">Maniac</span>
            </Link>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">{courseConfig.tagline}</p>
            <p className="text-gray-600 text-xs mt-2">Last updated {getLastUpdatedLabel()}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Site</p>
            <ul className="space-y-2">
              {[
                { label: "Start here", href: "/start-here" },
                { label: "Free kit", href: "/free-kit" },
                { label: "Verdicts", href: "/verdicts" },
                { label: "Course", href: "/course" },
                { label: "About David", href: "/about" },
                { label: "Tools I use", href: "/tools" },
                { label: "Sponsors", href: "/sponsors" },
                { label: "Contact", href: "/contact" },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{l.label}</Link>
                </li>
              ))}
              <li>
                <a href={courseConfig.youtubeChannelUrl} target="_blank" rel="noopener noreferrer"
                  className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                  YouTube channel ↗
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Legal</p>
            <ul className="space-y-2">
              {[
                { label: "Legal Notice", href: "/legal-notice" },
                { label: "Terms and Conditions", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Refund Policy", href: "/refund" },
                { label: "Earnings Disclaimer", href: "/earnings-disclaimer" },
                { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
                { label: "Cookie Policy", href: "/cookies" },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{l.label}</Link>
                </li>
              ))}
              <li>
                <CookieSettingsLink className="text-gray-500 hover:text-gray-300 text-sm transition-colors" />
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-4 mb-6">
          <p className="text-gray-500 text-xs leading-relaxed">
            <strong className="text-gray-400">Earnings disclaimer:</strong>{" "}
            {courseConfig.earningsDisclaimer}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-4 border-t border-gray-900">
          <p className="text-gray-600 text-xs">
            © {year} {siteConfig.legal.operator}, trading as {courseConfig.siteName}. All rights reserved.
          </p>
          <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-gray-700 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:border-gray-500 hover:text-white">
            Livro de Reclamações Eletrónico
          </a>
          <p className="text-gray-600 text-xs">
            <a href={`mailto:${courseConfig.contactEmail}`} className="hover:text-gray-400 transition-colors">{courseConfig.contactEmail}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
