# P0 plan

Status: approved. Current state is in [PROGRESS.md](PROGRESS.md).

## 1. Setup decisions

1. **Disk.** `C:` is nearly full, so the project, pnpm store and temp files are on `D:`.
2. **Screenshots.** None were provided; the design direction in section 5 applies.
3. **Repository.** `D:\news` is its own git repository.

## 2. Defaults I chose (change any)

| Item | Default |
|---|---|
| Name | "Newsdesk", a placeholder held in one config file. Not trademark checked. |
| Readers | 18-45 in India, English, mostly phones |
| Coverage | National |
| Section order | India, World, Business, Technology, Politics, Sports, Entertainment, Explainers, Opinion |
| Package manager | pnpm |
| Postgres | Neon, new project (P3) |
| Media storage | Vercel Blob, new store (P3) |
| Email | Resend; printed to the console when running locally (P4) |
| Sign-in | Email and password, Argon2id, sessions stored in the database |
| Editor | Tiptap; HTML is sanitised on the server |
| Search | Postgres full text; simple in-memory search in the preview |
| Rate limits | Postgres table, no extra service |
| Spam | Honeypot and timing check; a CAPTCHA service only if you ask |
| Analytics | None |
| Password reset | Included (P4, needs email) |
| Author pictures | Initials, no stock faces for invented people |
| Photos | Scenes without identifiable faces, logos or number plates, captioned "Illustrative photo" |
| Preview deploy | `noindex`, so sample stories do not reach search engines |

## 3. Pages

| Page | Route | Phase | Layout notes |
|---|---|---|---|
| Home | `/` | P1 | Breaking bar, lead, secondaries, latest with times, section blocks, most read |
| Section | `/[section]` | P1 | Lead plus dense list, pagination |
| Topic | `/topic/[slug]` | P1 | Short description, reverse-time list |
| Article | `/story/[slug]` | P1 | All story types except live and video; photo story is a variant |
| Live blog | `/live/[slug]` | P1 | Key points, timestamped updates, newest first |
| Video | `/video`, `/video/[slug]` | P1 | Click to load, text summary |
| Author | `/author/[slug]` | P1 | Bio, beat, stories |
| Search | `/search` | P1 | Query, section and date filters |
| Latest | `/latest` | P1 | Time-ordered, grouped by day |
| Saved | `/saved` | P1 | In the browser first; synced to the account in P3 |
| Newsletter | `/newsletter`, `/newsletter/confirm`, `/newsletter/unsubscribe` | form P1, working P4 | |
| Sign up, log in | `/signup`, `/login` | screens P1, working P3 | Disabled with a notice in preview |
| Editor | `/write`, `/write/[id]` | P3 | |
| My stories | `/my-stories` | P3 | |
| Newsroom admin | `/admin/{review,home,breaking,sections,users,media}` | P3 | |
| About, contact | `/about`, `/contact` | P1 | Contact form works from P3 |
| Corrections | `/corrections` | P1 | Public log of corrected stories |
| Editorial policy | `/editorial-policy` | P1 | Draft text, marked unreviewed |
| Grievance redressal | `/grievance` | P1 | Draft text with blanks for officer details; form P3 |
| Privacy, terms | `/privacy`, `/terms` | P1 | Draft text, marked unreviewed |
| 404 | not-found | P1 | Search box and latest stories |
| Feeds and sitemaps | `/rss.xml`, `/rss/[section]`, `/sitemap.xml`, `/news-sitemap.xml` | P4 | |

Public pages show invented sample content marked [Sample].

## 4. Roles and workflow

| Action | Reader | Reporter | Editor | Admin |
|---|---|---|---|---|
| Read, save, subscribe | yes | yes | yes | yes |
| Write and submit own drafts | | yes | yes | yes |
| Approve or send back others' work | | | yes | yes |
| Publish, schedule, correct | | | yes | yes |
| Home order, breaking bar | | | yes | yes |
| Sections, users, roles | | | | yes |
| Media library | | upload | manage | manage |

- Draft -> submitted -> approved or sent back -> published (now or scheduled).
- Nobody approves a revision they wrote or edited. Admins cannot override this, so you
  need at least two people with editor or admin rights.
- A change to a published story is a new revision that goes through the same review.
- Factual changes need a visible correction note. Readers see dates and a summary of
  each revision, not the old text. Newsroom staff see the full text.
- Removed stories leave a notice at the same address.
- Live updates also need a second person. This is slower; say if editors should be able
  to post their own updates directly.
- A breaking bar item must link to a published story or live blog.
- Every approval, publish and role change is written to an audit log.

Data: User, Session, Story, Revision, Review, Correction, Source, Section, Topic, Media,
LiveUpdate, HomeSlot, BreakingItem, Subscriber, SavedStory, AuditLog.

## 5. Design direction (used only if there are no screenshots)

- **Character:** headlines first, thin rules instead of cards, no hero, no decorative motion.
- **Type:** Source Serif 4 for headlines and article text, Source Sans 3 for labels and
  controls. Self-hosted, Latin subset.
- **Colour, light:** white page, near-black text (#121212), grey rules, deep blue links
  (#0B4F9C). Red (#B3141B) only for breaking and live.
- **Colour, dark:** #111315 page, #E8E6E3 text, #8AB8F0 links. Follows the device, with a
  manual switch. Contrast to be checked in P1.
- **Phone:** one column; small right-hand thumbnails in lists; sections in a scrolling strip.
- **Desktop:** 12 columns, about 1200px. Home is lead and secondaries beside a latest rail.
- **Labels:** Opinion, Analysis and Sponsored shown in words above the headline and in lists.
- **Time:** stored in UTC, shown in IST.

## 6. Build approach

- Next.js App Router, Tailwind, Prisma. Pages render on the server; little client JavaScript.
- One content interface with two sources: sample files and Postgres. With no database
  configured the site builds read-only from the samples.
- Speed: sized and responsive images, priority only on the lead image, two font families.
  LCP is measured in a throttled lab run, which is not the same as a real phone.
- Checks: lint, type check, Vitest, Playwright at phone and desktop widths, build.

## 7. Phases

| Phase | Delivers | Needs from you |
|---|---|---|
| P1 | Public pages, sample content, running locally | Disk, screenshots or design approval, approval of the photo list |
| P2 | Preview deploy | GitHub account, public or private, commit email, Vercel sign-in |
| P3 | Database, accounts, editor, workflow | New database and storage, keys entered by you |
| P4 | Newsletter, SEO, security check, launch | Email provider, domain, lawyer's review |
