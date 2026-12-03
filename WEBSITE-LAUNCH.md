# aimoneymaniac.com: launch guide

This is the permanent site: an email-first home for practical "can you actually sell this?" AI builds and honest tool verdicts, with the course as a secondary offer. Hosting stays on Vercel.

## What's on the site

| Page | What it does |
|---|---|
| `/` | Hero, free kit sign-up (below the hero, mid-page and in the footer), kit contents, "How I test a build", small course block |
| `/start-here` | Short intro, three steps, the three paths with up to 3 videos each |
| `/free-kit` | Kit landing page and sign-up |
| `/free-kit/thanks` | "Check your inbox", a backup PDF download and a next video (noindex) |
| `/verdicts` | Verdict hub: cards with tool, category, score, and a Sponsored or Independent label |
| `/verdicts/<slug>` | One verdict per Markdown file in `content/verdicts/` |
| `/course` | Sales page or waitlist (`COURSE_MODE`). Buyers see their lessons |
| `/about` | David's story, what to expect, sponsorship disclosure |
| `/tools` | The tools David uses (footer only) |
| `/sponsors` | Media kit with stats as of Dec 3, 2026 and "Enquire for rates" (footer only) |
| `/contact` | Contact form, emailed to you through Resend |
| Legal | `/legal-notice`, `/terms`, `/privacy`, `/cookies`, `/refund`, `/earnings-disclaimer`, `/affiliate-disclosure` |

**Navigation:** Start Here, Verdicts, Free Kit (highlighted button), Course, About.
**Footer:** Start here, Free kit, Verdicts, Course, About, Tools, Sponsors, Contact, YouTube, the legal pages, Cookie settings, and the Livro de Reclamações button.

**Consent:**
- Google Analytics and UTM storage are off until a visitor accepts cookies.
- GA4 only counts visitors who accept, so count kit sign-ups in Kit and split them by `utm_content`.

---

## Launch checklist (in order)

### 1. Database
From your machine, in the project folder:

```
DATABASE_URL="<your Neon production connection string>" npx prisma db push
```

This adds optional attribution columns (`utmSource`, `utmMedium`, `utmCampaign`, `utmContent`, `utmTerm`, `landingPage`) to `User` and `Purchase`. Existing data is untouched. Do this before the deploy, or signup and checkout will fail.

### 2. Vercel environment variables (Project, Settings, Environment Variables, Production)

**Add:**

| Name | Value |
|---|---|
| `EMAIL_PROVIDER` | `kit` |
| `KIT_API_KEY` | Kit API v4 key (step 3a) |
| `KIT_FORM_ID_FREE_KIT` | ID of the "Free kit" form (step 3a) |
| `KIT_TAG_ID_FREE_KIT` | ID of the `free-kit` tag (optional) |
| `RESEND_API_KEY` | Resend API key (step 3b) |

**Optional:**

| Name | Value |
|---|---|
| `NOTIFY_FROM` | Defaults to `AI Money Maniac <alerts@aimoneymaniac.com>` |
| `NOTIFY_TO` | Defaults to `hello@aimoneymaniac.com` |
| `KIT_SUBSCRIBER_STATE` | Set to `active` only if the kit email doesn't arrive in the smoke test (step 6) |
| `NEXT_PUBLIC_COURSE_MODE` | `waitlist` to close enrollment. Leave unset for live. Then also set `KIT_FORM_ID_COURSE_WAITLIST` |

**Check these exist:**
- `DATABASE_URL`, `NEXTAUTH_SECRET`
- `NEXTAUTH_URL=https://www.aimoneymaniac.com`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`

**Delete if present:**
- Abacus: `ABACUSAI_API_KEY`, `WEB_APP_ID`, `NOTIF_ID_COURSE_PURCHASE`
- Make and webhooks: `NOTIFY_WEBHOOK_URL`, `NOTIFY_WEBHOOK_SECRET`, `EMAIL_WEBHOOK_URL`, `EMAIL_WEBHOOK_SECRET`
- Old email tools: anything starting `MAILERLITE_`

### 3. Kit, Resend and DNS

#### 3a. Kit (free plan)
1. **API key:** in Kit, go to Settings, then Developer, and create an **API v4 key**. Put it in `KIT_API_KEY`.
2. **Form:**
   - Go to Grow, then Landing Pages & Forms, then Create new, then Form, and name it "Free kit". The design doesn't matter; the site uses its own form.
   - The form ID is the number in the form's URL, e.g. `app.kit.com/forms/designers/1234567/edit`. Put it in `KIT_FORM_ID_FREE_KIT`.
3. **Tag (optional):** go to Grow, then Subscribers, then Create a tag, and call it `free-kit`. The tag ID is in the tag page's URL. Put it in `KIT_TAG_ID_FREE_KIT`.
4. **Delivery email:** open the form's Settings, then **Incentive**.
   - Tick **Send incentive email** and keep **double opt-in** on. This is your proof of consent.
   - **Subject:** `Confirm and get your free kit: Build and Pitch Your First AI Website`
   - **Body:** `Hi {{ subscriber.first_name }}, click the button below to confirm your email and open the kit. It's a 16-page PDF: the brief, 7 copy-paste prompts, time and cost estimates, pricing ranges, the pitch and a delivery checklist. David`
   - **Button text:** `Confirm and download the kit`
   - **Incentive / download:** choose a URL and use `https://www.aimoneymaniac.com/free-kit/build-and-pitch-your-first-ai-website.pdf`. You can also upload the same PDF to Kit.
5. **Sender:** in Settings, then Email, set the sender to `David dos Santos <hello@aimoneymaniac.com>`. Kit sends a confirmation to that address, which forwards to your Gmail.
6. **Verified sending domain:** in Settings, then Email, then Verified sending domain, enter `aimoneymaniac.com`. Kit shows the records for step 3c.

How the site uses Kit:
- It creates each subscriber as `inactive`, adds them to the form (which sends the incentive email), then tags them.
- Clicking confirm makes them active and opens the PDF.
- The thank-you page also links to the PDF as a backup.

Welcome sequences need a paid Kit plan. Not needed now.

#### 3b. Resend (purchase and contact alerts)
1. Sign up at resend.com, go to **Domains**, then **Add domain**, and enter `aimoneymaniac.com`. Pick the EU region if offered.
2. Go to **API Keys**, then **Create**, with "Sending access" for that domain. Put it in `RESEND_API_KEY`.
3. Resend shows three records for step 3c. Click **Verify** once they're added.

Alerts go from `alerts@aimoneymaniac.com` to `hello@aimoneymaniac.com`. Contact alerts set reply-to to the visitor, so you can just hit reply.

#### 3c. DNS records in Namecheap (Domain List, aimoneymaniac.com, Manage, Advanced DNS)

> **Important: Resend and Namecheap's email forwarding can't both run.**
> Resend needs an MX record on `send.aimoneymaniac.com`. In Namecheap, any MX record requires switching **Mail Settings** from "Email Forwarding" to **Custom MX**, and that switches off Namecheap's forwarding of `hello@`.
>
> **Fix: keep the same behaviour (hello@ forwards to your Gmail) through ImprovMX instead.** It's free for 1 domain, 25 aliases and 500 forwards a day.
> 1. Note where `hello@` currently forwards: Domain List, Manage, Redirect Email.
> 2. Create a free account at improvmx.com, add `aimoneymaniac.com` and create the alias `hello` pointing to your Gmail.
> 3. Make the DNS changes below in one sitting.

Paste only the part before `.aimoneymaniac.com` into Host. Always copy values from the Kit, Resend and ImprovMX dashboards; the ones marked "from dashboard" are unique to your account.

**Mail Settings (switch to Custom MX)**

| Type | Host | Value | Priority |
|---|---|---|---|
| MX | `@` | `mx1.improvmx.com` | 10 |
| MX | `@` | `mx2.improvmx.com` | 20 |
| MX | `send` | `feedback-smtp.<region>.amazonses.com` (from Resend dashboard) | 10 |

**Host Records**

| Type | Host | Value | Purpose |
|---|---|---|---|
| TXT | `@` | `v=spf1 include:spf.improvmx.com ~all` | Replaces the existing `v=spf1 include:spf.efwd.registrar-servers.com ~all`. Only one SPF record allowed at `@` |
| TXT | `send` | `v=spf1 include:amazonses.com ~all` (from Resend dashboard) | Resend SPF |
| TXT | `resend._domainkey` | long `p=...` key (from Resend dashboard) | Resend DKIM |
| CNAME | e.g. `ckespa` | from Kit dashboard | Kit SPF |
| CNAME | e.g. `cka._domainkey` | from Kit dashboard | Kit DKIM |
| CNAME | e.g. `cka2._domainkey` | from Kit dashboard | Kit DKIM |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:hello@aimoneymaniac.com` | DMARC (Kit also shows this) |

Leave the existing Vercel records (`A @` and `CNAME www`) alone.

**After saving:**
- Click Verify in Resend, Validate in Kit and verify in ImprovMX. DNS can take up to a few hours.
- Send a test email to `hello@aimoneymaniac.com` from another account and check it reaches Gmail.

### 4. Stripe webhook
- In Stripe, go to Developers, then Webhooks. Make sure there is an endpoint for `https://www.aimoneymaniac.com/api/webhook/stripe` with the events `checkout.session.completed` and `checkout.session.expired`.
- Its signing secret must match `STRIPE_WEBHOOK_SECRET` in Vercel.
- The charge amount now comes from `lib/course-config.ts` ($97).

### 5. Livro de Reclamações
Register the business at https://www.livroreclamacoes.pt as an operator (David Carlos dos Santos, freelance sole trader), so complaints reach you. The site already links to the platform from the footer, the Terms and the Legal Notice.

### 6. Deploy, then smoke test
Apply the patch (`git apply aimm-final.patch`) or unzip the final zip at the repo root. Then commit and push to `main`. Vercel deploys automatically.

Use a private browser window for each test:

1. **Kit delivery**
   - Open `/free-kit?utm_source=youtube&utm_medium=video&utm_campaign=free-kit&utm_content=smoke-test`.
   - Accept cookies and sign up with a real address. You should land on `/free-kit/thanks`, and its download button should open the PDF.
   - The Kit email should arrive. Click confirm: the PDF opens and the subscriber shows as active and tagged in Kit.
   - If no email arrives within 10 minutes: check Vercel, then Logs, for `[subscribe]` errors. If none, set `KIT_SUBSCRIBER_STATE=active`, redeploy and retry.
2. **Signup and checkout**
   - From `/course`, click "Start the course" and create an account. You should reach Stripe Checkout showing **$97**.
   - Pay with a live card and refund it in Stripe afterwards, or switch to test keys for this check.
   - After paying, `/purchase/success` should confirm and `/course` should show the modules.
   - You should get a "New course purchase" email at hello@. In Neon, the `Purchase` row should have `utmContent`.
3. **Cancel path:** start checkout and press back in Stripe. `/course` should show "Checkout was cancelled".
4. **Contact form:** send a message from `/contact`. It should arrive at hello@ with reply-to set to the address you entered.
5. **Login:** log out, log in with email, then with Google. Both should work, and `/dashboard` should load.
6. **Pages:** check `/sitemap.xml`, `/robots.txt`, `/start-here`, `/verdicts`, `/tools`, `/sponsors` and the legal pages, then open the site on your phone.
7. **GA4:**
   - In DebugView, with the GA Debugger extension and cookies accepted, a kit sign-up fires `generate_lead` with `utm_content`.
   - Mark `generate_lead` and `purchase` as key events.
   - Register `utm_content` and `form_location` as custom dimensions.

---

## Placeholders still to fill

Everything below is hidden or falls back cleanly until you fill it in.

| What | Where | Until then |
|---|---|---|
| Your photo | Replace `public/david.jpg` (square, 400 x 400 or larger) | A grey placeholder shows on About and the course page |
| "Watch a real build" video | `featuredVideoUrl` in `lib/site-config.ts` | The homepage link goes to the YouTube channel |
| Thank-you page video | `thanksNextVideo.url` in `lib/site-config.ts` | Links to the channel |
| Course sample lesson | `sampleLessonEmbedUrl` in `lib/site-config.ts` (`https://www.youtube-nocookie.com/embed/VIDEO_ID`) | The sample lesson section and button are hidden |
| Start Here videos (up to 3 per path, 9 total) | `startHereVideos` in `lib/site-config.ts`, e.g. `{ title: '...', url: 'https://youtu.be/...' }` | Each path links to the channel |
| Sponsor stats not in the media kit: top countries, age and gender, lifetime views, email list size | `audienceExtras` in `lib/sponsors-data.ts`, from YouTube Studio, Analytics, Audience. Update `asOf` too | Hidden |
| First real verdict | Copy `content/verdicts/_example-verdict.md` to e.g. `lovable.md`, fill it in, set `published: true` | `/verdicts` shows "The first verdicts are being written" |
| Tools list | `lib/tools-data.ts`: check each tool and line, remove any you don't use, add affiliate links with `affiliate: true` | Shows the current list |
| Kit PDF personal notes (8, optional) | `content/free-kit/build-and-pitch-your-first-ai-website.md`: the `[DAVID: ...]` lines (first build story, screenshots, fixes, builder used, actual hours, actual spend, your Harbor Lane price, video link). Write them as normal text, then run `python scripts/build-kit-pdf.py` | Left out of the PDF; the kit reads complete without them |
| Address, NIF, phone (left blank by choice) | `siteConfig.legal` in `lib/site-config.ts` | Not shown. DL 7/2004 lists address and NIF as required for online sellers |
| Open Graph image | `public/og-image.png` (1200 x 630) is the original. Replace it if it shows old branding | Used for link previews |

## How to update things later

- **New verdict:** add one Markdown file to `content/verdicts/`, push, done. Sponsored ones get `sponsored: true`.
- **Sponsor stats:** edit `lib/sponsors-data.ts` and the `asOf` date.
- **Kit PDF:** edit the Markdown, run `python scripts/build-kit-pdf.py` (needs `pip install markdown playwright` and `python -m playwright install chromium`) and commit both files in `public/free-kit/`.
- **"Last updated" date:** `lastUpdated` in `lib/site-config.ts`. Legal pages have their own `legal.lastUpdated`.
- **Close the course:** set `NEXT_PUBLIC_COURSE_MODE=waitlist` in Vercel and redeploy.
