# Progress

## P2: preview deploy (8 December 2026) - in progress

- Repository: https://github.com/adsbender10-web/newsdesk (public). Commits use that
  account's GitHub no-reply address.
- Before pushing, a clean copy of the committed files installed and built.
- Site address now follows the Vercel project address unless `SITE_URL` is set.
- Not done yet: the Vercel project and the preview itself.

## P1: public pages with sample content (8 December 2026) - accepted

Done
- All public pages in [PLAN.md](PLAN.md) section 3 marked P1.
- 32 invented stories, 6 invented authors, 5 topics. Every headline carries [Sample].
- Light and dark themes; saved stories kept in the browser; search without JavaScript.
- Byline, published and updated times in IST, sources, correction notes, revision history.
- Basic page metadata and article structured data. Search engines are blocked.
- Own git repository.

Checked
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (44), `pnpm build`, `pnpm test:e2e` (82): pass.
- Browser tests, phone and desktop width, in Edge: 29 addresses return 200, have one main
  heading, no sideways scroll, no console errors and no violations from axe in light or
  dark; 404s; save and remove; theme persists; search; images load; noindex.
- By eye: home (phone, desktop, dark), article, explainer, live blog (phone, dark),
  section, search, grievance.
- Lighthouse mobile simulation, local server, 3 runs each, home and article: LCP 0.92-0.94s,
  CLS 0, performance 99-100, accessibility 100.

Photographs (added 8 December 2026)
- 40 downloaded and inspected; 30 are on the site, 10 were unsuitable. No placeholders
  remain. Sources and edits are in [PHOTOS.md](PHOTOS.md).
- Rerun afterwards: lint, type check, 44 unit tests, build: pass. 82 browser tests pass
  with `--workers=2`. With the usual 4 workers, runs had 3 and then 1 accessibility scans
  time out on this busy computer (no violations reported).
- Lighthouse, same setup, 3 runs each: home LCP 2.63s, 1.10s, 1.08s; metro article
  1.17-1.19s; CLS 0; accessibility 100. The 2.63s run spent 3.6s waiting for the lead
  image to be resized for the first time. Performance scores varied from 69 to 94.
- By eye: home (phone), reservoir article (phone), sports section (desktop).

Not checked
- A real phone, or a real network. LCP must be measured again on the deployed preview.
- Safari, Firefox, iOS. Screen reader. Full keyboard walk-through.
- The other pages by eye (only by automated tests).
- The sample text for accidental overlap with real names. Names were invented, not searched.
- Build on Vercel (P2).

Not built yet
- Video playback: no video file.
- Newsletter, sign up, log in, contact and grievance forms are shown but disabled.
- RSS and sitemaps (P4). Editor, my stories, admin (P3).
- "Most read" is a fixed list. Real counting comes with the database.

Defaults chosen while building (change any)
- Breaking bar shows on every page.
- On phones, Latest, Video and Log in sit in the section strip.
- Sponsored stories are left out of Latest, Related and structured data.

## P0: plan and design direction (7 December 2026) - approved

[PLAN.md](PLAN.md) and [LEGAL.md](LEGAL.md). No `reference-ui` screenshots existed, so the
design direction in PLAN.md section 5 was used for every page.
