// lib/sponsors-data.ts
// Numbers for /sponsors. Source: 1stCollab media kit export, December 3, 2026
// (YouTube data marked "Verified by YouTube"). Update the date whenever you update the numbers.
//
// TODO(David): not in the source, so hidden on the page until added here from
// YouTube Studio > Analytics > Audience (with the date you pulled them):
//   - top countries, age and gender, lifetime channel views, email list size.
// Add them to `audienceExtras` below as { label, value } and they will appear.

export const sponsorStats = {
  asOf: 'Dec 3, 2026',
  sourceNote: 'YouTube data verified via 1stCollab',
  channelUrl: 'https://www.youtube.com/@AI-MoneyManiac',
  channelLabel: 'youtube.com/@AI-MoneyManiac',
  platform: 'YouTube',
  audience: [
    { label: 'Subscribers', value: '17.9K' },
    { label: 'Total videos published', value: '227' },
  ],
  // TODO(David): e.g. { label: 'Top countries', value: 'US, UK, India' } — leave empty to hide
  audienceExtras: [] as { label: string; value: string }[],
  longForm30d: [
    { label: 'Videos published', value: '4' },
    { label: 'Average views per video', value: '989' },
    { label: 'Average likes per video', value: '57' },
    { label: 'Engagement rate', value: '6.6%' },
  ],
  shorts30d: [
    { label: 'Shorts published', value: '1' },
    { label: 'Average views', value: '32' },
    { label: 'Average likes', value: '3' },
  ],
  recentVideos: [
    { views: '1.6K', age: 'published 3 weeks earlier' },
    { views: '1.5K', age: 'published 4 weeks earlier' },
    { views: '794', age: 'published 3 days earlier' },
    { views: '265', age: 'published 20 hours earlier' },
  ],
  pastSponsors: [
    { name: 'Viktor', views: '3.5K views', when: 'about 1 month before export' },
    { name: 'Hypernatural Systems', views: '10.3K views', when: 'about 10 months before export' },
    { name: 'Hypernatural Systems', views: '3.7K views', when: 'about 6 months before export' },
    { name: 'Relume', views: '2.1K views', when: 'about 5 months before export' },
  ],
  formats: ['YouTube dedicated video', 'YouTube 60-second integration', 'YouTube Short', 'Bundles of the above'],
  bookingUrl: 'https://app.1stcollab.com/ai.moneymaniac',
}
