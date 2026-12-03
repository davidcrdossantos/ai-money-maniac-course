import { siteConfig } from '@/lib/site-config'

// Shared layout for legal pages. Styles headings, lists and links inside the page
// (the site has no Tailwind typography plugin, so `prose` classes did nothing).
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950 px-4 py-16">
      <article
        className="mx-auto max-w-3xl text-gray-300 leading-relaxed
          [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white
          [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-semibold [&_h3]:text-white
          [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6
          [&_a]:text-green-400 [&_a]:underline hover:[&_a]:text-green-300
          [&_strong]:text-white [&_table]:mb-6 [&_table]:w-full [&_table]:text-sm
          [&_th]:border-b [&_th]:border-gray-700 [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:text-white
          [&_td]:border-b [&_td]:border-gray-800 [&_td]:py-2 [&_td]:pr-4 [&_td]:align-top"
      >
        <h1 className="mb-2 text-3xl font-extrabold text-white sm:text-4xl">{title}</h1>
        <p className="mb-10 text-sm text-gray-500">Last updated {siteConfig.legal.lastUpdated}</p>
        {children}
      </article>
    </div>
  )
}
