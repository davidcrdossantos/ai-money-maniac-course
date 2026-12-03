# Website Stage 1: email-first test

Shipped on branch `stage-1-email-first`. Stage 2 is not started.

## What changed

| Area | Files | Change |
|---|---|---|
| Config | `lib/site-config.ts` (new) | `COURSE_MODE` flag, single `lastUpdated` date, kit contents, placeholder video URLs, the three paths (AI Content, AI Services, AI Products) |
| Email opt-in | `lib/email-provider.ts`, `app/api/subscribe/route.ts` (new) | Provider-agnostic sign-up: webhook, Kit or MailerLite. Validation, honeypot, too-fast-submit trap |
| UTM tracking | `lib/utm.ts`, `components/utm-capture.tsx` (new) | Saves utm_* on any landing page (localStorage and 90-day cookie). Sends last-touch as `utm_*`, first-touch as `first_utm_*` |
| Forms | `components/signup-form.tsx`, `kit-signup-box.tsx`, `footer-signup.tsx` (new) | Full and compact form. Fires GA4 `generate_lead` (kit) or `join_waitlist` (course) with UTMs. Hidden UTM fields |
| Homepage | `app/page.tsx` | Email-first: hero, kit preview, sign-up below hero, kit contents, "How I test", mid-page sign-up, small "Want to go deeper?" course block. Own nav, banner and duplicate footer removed |
| Free kit | `app/free-kit/page.tsx`, `app/free-kit/thanks/page.tsx` (new) | Landing page and thank-you page (noindex) with next video |
| Course | `components/course-sales.tsx` (new), `app/course/page.tsx` | Sales page moved to `/course`. Buyers still see their modules. Non-buyers and logged-out visitors see the sales page (live) or waitlist (waitlist). Sample lesson slot and sprint explainer in live mode |
| Paywall | `components/paywall.tsx` | Removed hardcoded "$9.99" and "6 modules"; reads price and counts from config |
| Nav and footer | `components/header.tsx`, `components/footer.tsx` | Home, Course, About, Contact, Log in, plus a highlighted "Get the free kit" button. One footer, kit sign-up first, no course button |
| About | `app/about/page.tsx` | "Get Started Free" removed. False "case studies" and "Community" claims removed. Kit sign-up added. Full rewrite is Stage 2 |
| Paths and modules | `lib/course-data.ts` | `track` replaced with `paths[]` plus `core`. Path focus lines are generated from data, so they can't drift. UK spellings changed to US |
| SEO | `app/layout.tsx`, `app/*/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` | Title template, new descriptions with no "passive income", Open Graph and Twitter cards, canonical URLs, noindex on account pages |
| Copy | `lib/course-config.ts`, signup and certificate pages | Tagline with no em dash, US date format, `lastCurriculumReview` retired |

## Module mapping (please confirm)

| Module | Paths | Note |
|---|---|---|
| 1 Introduction to AI | Core (all) | |
| 2 One-Person AI Creative Studio | AI Content | |
| 3 Digital Products | AI Products, shared with AI Content | Was in the Content path but tagged Products. Now shows both tags |
| 4 Websites and Business Tools | AI Services | |
| 5 Lead Delivery Business | AI Services | |
| 6 Receptionists and Voice Agents | AI Services | |
| 7 Complex AI Agents | AI Services, shared with AI Products | Was tagged Services but sat in the Products path. Now shows both tags |
| 8 Micro-SaaS | AI Products | |
| 9 Win Customers (30-day sprint) | Core (all) | |

Resulting focus lines: AI Content = Modules 2, 3 and 9. AI Services = Modules 4, 5, 6, 7 and 9. AI Products = Modules 3, 7, 8 and 9.
To change a mapping, edit `paths:` on that module in `lib/course-data.ts`.

## Placeholders to fill

- `public/david.jpg`: your photo (currently a grey placeholder). Square, at least 400x400.
- `public/kit-preview.svg`: real kit mockup. To use a PNG or JPG instead, update `kit.previewImage` in `lib/site-config.ts`.
- `lib/site-config.ts`:
  - `featuredVideoUrl` ("Watch a real build")
  - `thanksNextVideo` (title and URL)
  - `sampleLessonEmbedUrl` (`https://www.youtube-nocookie.com/embed/VIDEO_ID`)
  - `kit.deliveryUrl` (optional direct kit link)
  - `kit.contents` copy: check every line is true of the real kit
  - `lastUpdated`
- The kit itself: example site, brief, prompts, time and cost, pitch.
- Email provider env vars (below).
- `lib/course-config.ts` `siteUrl`: confirm whether the canonical domain is `www.` or the bare domain. Sitemap, robots and canonicals use it.
- Homepage and About both say sponsored videos are always labeled. Confirm that's true for every past video.

## Connect the email sign-up

Set these in Vercel (Project, Settings, Environment Variables), then redeploy.

**Option A: webhook (recommended; works with any email tool)**
```
EMAIL_PROVIDER=webhook
EMAIL_WEBHOOK_URL=https://hook.eu2.make.com/xxxxx
EMAIL_WEBHOOK_SECRET=any-long-random-string   # optional, sent as X-Webhook-Secret
```
The JSON body contains `email`, `first_name`, `list` (`free-kit` or `course-waitlist`), `tags`, `page_path`, `form_location`, `signed_up_at`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `landing_page`, and the `first_*` versions of each.
In Make: Custom webhook, then (optionally) a filter on the secret, then your ESP's "add subscriber" module with the tag from `list`.

**Option B: Kit (ConvertKit)**
```
EMAIL_PROVIDER=kit
KIT_API_KEY=...            # v4 API key
KIT_FORM_ID_FREE_KIT=...   # and/or KIT_TAG_ID_FREE_KIT
KIT_FORM_ID_COURSE_WAITLIST=...   # and/or KIT_TAG_ID_COURSE_WAITLIST
EMAIL_SEND_UTM_FIELDS=true # only after creating custom fields utm_source, utm_medium, utm_campaign, utm_content
```

**Option C: MailerLite**
```
EMAIL_PROVIDER=mailerlite
MAILERLITE_API_KEY=...
MAILERLITE_GROUP_ID_FREE_KIT=...
MAILERLITE_GROUP_ID_COURSE_WAITLIST=...
EMAIL_SEND_UTM_FIELDS=true # only after creating those custom fields
```

If `EMAIL_PROVIDER` is not set in production, the form shows an error, so a missing setup can't fail silently. Locally it logs to the terminal.

Set up kit delivery inside your email tool: an automation on the `free-kit` tag or form that sends the kit email.

## Course mode

`NEXT_PUBLIC_COURSE_MODE=waitlist` in Vercel switches `/course` to the waitlist. Leave it unset for `live`. Redeploy after changing it.
Existing buyers can log in and use the course in either mode. `/signup` still works directly in waitlist mode, so don't link it anywhere while the course is closed.

## Test the GA4 `generate_lead` event

1. Deploy (or `npm run dev`), then open `/free-kit?utm_source=youtube&utm_medium=video&utm_campaign=test&utm_content=test-video`.
2. In GA4, go to Admin, then DebugView. Install the "Google Analytics Debugger" Chrome extension so your browser shows up there.
3. Submit the form with a real address. In DebugView you should see `generate_lead` with `utm_content = test-video`, `form_location = free-kit-page` and `list = free-kit`.
4. In Admin, open Events, find `generate_lead` (it can take up to 24 hours to appear) and mark it as a **key event**.
5. To read results per video, go to Admin, then Custom definitions, and register event-scoped dimensions for `utm_content` and `form_location`. Then build an Explore report of `generate_lead` count by `utm_content`.
6. UTM convention for every video: `?utm_source=youtube&utm_medium=video&utm_campaign=free-kit&utm_content=<video-slug>`. Use `utm_medium=pinned_comment` for the pinned comment link so you can compare the description and the comment.

Sessions per video come from GA4's own session source/medium/campaign and content dimensions, from the same UTM links.

## Before you deploy: database update (required)

`User` and `Purchase` now have optional attribution fields (`utmSource`, `utmMedium`, `utmCampaign`, `utmContent`, `utmTerm`, `landingPage`). All are nullable, so no existing data changes. The repo has no migrations folder, so push the schema to Neon:

```
DATABASE_URL="<your Neon production URL>" npx prisma db push
```

Run this **before** the deploy goes live. Otherwise signup and checkout will fail, because they write the new columns.

## Fixes in the second commit (Stripe, login, UTM, legal)

**Stripe**
- `lib/stripe.ts`: the price now comes from `course-config.ts` through `getCoursePriceCents()` ($97 now; it was hardcoded at $9.99). The product name and description come from config too.
- `app/api/checkout/route.ts`:
  - accepts GET (redirects straight to Stripe) as well as POST;
  - logged-out visitors go to `/signup`, buyers go to `/dashboard`;
  - waitlist mode refuses checkout;
  - cancel returns to `/course?checkout=cancelled`, which shows a notice;
  - UTMs go into Stripe metadata and the `Purchase` row.
- `app/api/webhook/stripe/route.ts`: upserts the `Purchase` by `stripeSessionId`, so retried events are safe. Removed the $9.99 fallback amount.
- `app/api/checkout/verify/route.ts`:
  - checks the Stripe session belongs to the logged-in user;
  - the notification email shows the real amount;
  - returns data for a GA4 `purchase` event.
- `/purchase/success` fires GA4 `purchase` (transaction ID, value, currency) once per order. Mark `purchase` as a key event in GA4.
- `/pricing` (stale copy) now redirects to `/course#pricing`, so old links still work.

**Login and signup**
- `/signup` posts to `/api/signup` (it was posting to a route that doesn't exist), then does a full navigation to `/api/checkout`, so the redirect to Stripe works.
- An existing email gets "Log in instead" (409), and the login link carries `callbackUrl=/api/checkout`, so the person goes straight to payment.
- `/login` honours `callbackUrl` for email and Google sign-in (same-site paths only).
- Emails are matched case-insensitively at signup and login, and saved in lower case.
- Server-side validation: valid email and a password of at least 8 characters.

**UTM**
- `/api/signup` saves first-touch UTMs on the `User` from the `aimm_utm_first` cookie.
- Google sign-ups get them backfilled at checkout.
- Each `Purchase` gets last-touch UTMs.

**Legal and consent**
- New pages: `/earnings-disclaimer`, `/affiliate-disclosure` and `/cookies`. They're linked in the footer and listed in the sitemap.
- `/privacy`, `/terms` and `/refund` are rewritten with a shared `LegalPage` layout. The old `prose` classes did nothing because the typography plugin isn't installed.
- The privacy policy now covers:
  - the email list and attribution data;
  - legal bases;
  - providers (Vercel, not Netlify);
  - transfers;
  - retention;
  - GDPR rights and the CNPD.
- Google Consent Mode v2 is set in `app/layout.tsx`: everything is denied by default and updated from the banner choice. The cookie banner is in `components/cookie-consent.tsx`, with Accept and Reject given equal weight and a "Cookie settings" link in the footer.
- UTM cookies last only for the browser session until analytics consent, then 90 days.

### Check these legal points yourself (I'm not a lawyer)

- `siteConfig.legal` in `lib/site-config.ts`: the operator name, whether to add a company or address, and `emailProviderName`.
- The affiliate disclosure says "A sponsor pays for the feature, not the opinion" and "I recommend tools I have used myself". These must match your sponsor contracts. Your own rule is no negative verdicts on current sponsors, which a reader could see as conflicting with "not the opinion". Either soften that line or add the honest-verdict clause to contracts first.
- Setting the session-only UTM cookie before consent is a judgement call under EU cookie rules. The strictest reading would wait for consent.

## Third commit: Abacus removed, strict consent, Portuguese legal requirements

**Abacus removed**
- The `apps.abacus.ai` script is gone from `app/layout.tsx`.
- `.yarnrc.yml` is deleted. It pointed at Abacus's hosting folder, and Vercel uses npm anyway.
- Purchase notification emails went through Abacus's email API. They now go through `lib/notify.ts` to `NOTIFY_WEBHOOK_URL` (see below).
- Purchase completion lives in one place, `lib/purchases.ts`, used by both the Stripe webhook and the success page. The course unlocks and the notification fires exactly once, whichever arrives first. Before, the email only sent if the buyer landed back on the success page.
- **The contact form now delivers messages** through the same webhook, with validation and a visible error state. In production, if the webhook isn't set, the form tells the visitor to email you instead of failing silently.
- The contact page showed `aimoneymachine93@gmail.com`. It now uses `courseConfig.contactEmail` like the rest of the site.

**Strict consent**
- **UTMs:** nothing is written to the browser before consent. Tags are held in page memory only, which survives clicking around the site but not a reload.
  - When a visitor submits the kit form or creates an account, the tags travel with that submission. The privacy policy discloses this.
  - Checkout receives them in the URL.
  - After consent they're saved for 90 days. Rejecting or withdrawing consent deletes them.
- **Google Analytics:** the script doesn't load at all until the visitor accepts (basic Consent Mode). Withdrawing consent deletes the `_ga` cookies. GA4 events (`generate_lead`, `purchase`) are only sent with consent.
- **YouTube:** the sample lesson is click-to-load, so nothing loads from YouTube until the visitor presses play.

**What strict consent does to your two-week gate:** GA4 now only counts sign-ups from visitors who accept cookies, so it will undercount. Judge the gate on the sign-up count in your email tool, broken down by `utm_content` (every sign-up carries it). Use YouTube Studio for clicks and views.

**Portuguese and EU legal requirements**
- **New `/legal-notice` page:** your business details, the Livro de Reclamações and the alternative dispute resolution bodies (CNIACC and the Portal do Consumidor). It's linked in the footer, with a prominent Livro de Reclamações Eletrónico button at the bottom of every page.
- **Terms:**
  - who you are buying from;
  - the EU 14-day withdrawal right, explained alongside the 30-day guarantee;
  - complaints and dispute bodies;
  - Portuguese law with consumer protections kept.
- **Footer:** the copyright line names you as the operator.
- **Signup page:** "By creating an account you agree to the Terms and Privacy Policy".

## Connect owner notifications (purchases and contact form)

```
NOTIFY_WEBHOOK_URL=https://hook.eu2.make.com/xxxxx
NOTIFY_WEBHOOK_SECRET=any-long-random-string   # optional, sent as X-Webhook-Secret
```

In Make: create a Custom webhook, then a router on `type` (`purchase` or `contact`), then "Send an email" to yourself.
- Purchase payloads include `customer_email`, `customer_name`, `amount`, `currency`, `stripe_session_id`, `utm_source`, `utm_campaign` and `utm_content`.
- Contact payloads include `name`, `email` and `message`. Set the email's reply-to to `email`.

As a backup with no setup, turn on Stripe's own "Successful payments" email under Stripe Dashboard, Settings, Notifications.

## Needed from David (legal)

Put these in `siteConfig.legal` in `lib/site-config.ts`. They appear on the Legal Notice, Terms and Privacy pages.
1. **Full name as registered with Finanças.** Portuguese law asks for your full name; the site currently shows "David dos Santos".
2. **Business postal address.** Required for online sellers.
3. **NIF**, and your VAT number if you're registered for VAT.
4. **Contact phone number.** Expected alongside email.
5. **Contact email:** confirm `hello@aimoneymaniac.com` exists and you receive it. Otherwise change `contactEmail` in `lib/course-config.ts`.
6. **Livro de Reclamações Eletrónico:** register your business at livroreclamacoes.pt, which is how complaints reach you. Linking to the platform alone isn't enough.
7. **Email tool name** (`emailProviderName`) for the privacy policy.
8. **Sponsor wording** in the affiliate disclosure (see above).
9. **VAT on course sales (for your accountant):** selling digital courses to consumers in other EU countries can mean charging their country's VAT through OSS, depending on your Portuguese VAT regime and EU sales thresholds. Stripe Tax can calculate it if needed.

Also turn on double opt-in in your email tool. It's the cleanest proof of consent for the email list.

## Still open

1. **Lesson preview flags aren't honoured.** Non-buyers can't open "free preview" lessons.
2. **Newer local copy.** If one exists, merge these changes into it rather than this one.

## Deploy checklist

1. Run `npx prisma db push` against production (see above).
2. In Vercel, set:
   - `EMAIL_PROVIDER` and its keys;
   - `NOTIFY_WEBHOOK_URL`;
   - `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`;
   - `NEXTAUTH_URL=https://www.aimoneymaniac.com` (or your canonical domain).
3. Delete the old Abacus variables from Vercel: `ABACUSAI_API_KEY`, `WEB_APP_ID` and `NOTIF_ID_COURSE_PURCHASE`.
4. In Stripe, set the webhook endpoint `https://<domain>/api/webhook/stripe` with events `checkout.session.completed` and `checkout.session.expired`.
5. Fill in the legal details above, then push.
6. Do one test purchase (test key, or a live purchase you refund), and send one contact form message.
7. In GA4, mark `generate_lead` and `purchase` as key events.
