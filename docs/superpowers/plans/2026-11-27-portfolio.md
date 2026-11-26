# Personal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn a clone of victoreke.com into the owner's portfolio. The UI stays identical, content comes from local files, and new Certifications and Activities pages are added.

**Architecture:** Clone the original Next.js 14 App Router repo and remove Sanity. Each page imports typed arrays from `app/data/*.ts` instead of calling `sanityFetch`. New pages reuse the existing Projects card grid and the Work Experience timeline (extracted into one shared component).

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind 3, next-themes, framer-motion, react-icons, react-github-calendar. Tests use Node 26's built-in `node --test` with native TypeScript stripping. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-27-portfolio-design.md`

## Global Constraints

- The UI must match victoreke.com. Copy existing Tailwind class strings verbatim. Never invent new colours, fonts or card styles.
- Pages: Home `/`, About `/about`, Projects `/projects` + `/projects/[project]`, Certifications `/certifications`, Activities `/activities` (nav label "Activities").
- No Sanity, Blog, Photos, Studio, giscus, quiz/table/YouTube widgets, Buy-me-a-coffee, revalidate API, or Heroes section.
- Stay on Next 14. No major upgrades. Add no new dependencies.
- Keep `LICENSE` and the font files in `app/assets/font/` unchanged.
- The footer must contain a visible link to `https://victoreke.com` as attribution.
- Placeholder content uses the literal string `Your Name` (and similar obvious placeholders) so leftovers can be found with grep.
- No Victor Eke personal content may remain: name, bio, logo, socials, Cloudinary OG URLs, the Google verification tag, `?ref=victoreke.com`. The only exceptions are the footer attribution link and `LICENSE`.
- Dates in data files are ISO strings, `YYYY-MM-DD` or `YYYY-MM`.
- Data files use `import type` only for types, so Node can strip them in tests.
- Reference repo checkout for reading: `C:/Users/LENOVO/AppData/Local/Temp/claude/8f4e3f8f95c7cbfd/bf9bfd8c-a42f-47fa-9f8c-32f55c6118c8/scratchpad/ref`

## Review Focus

1. **Dates in timezones west of UTC:** `new Date("2024-09-01")` is UTC midnight, so a viewer in the US sees "Aug 31". All date formatting must pin `timeZone: "UTC"`. Tested in Task 2.
2. **URLs that already have a query string** (Credly, Coursera, LinkedIn): today `RefLink` appends `?ref=victoreke.com`, which corrupts them. RefLink must pass `href` through unchanged. Checked in Task 4 against the built HTML.
3. **Optional fields missing:** an activity with no logo or url, a project with no live URL or repo, a cert with no credential link or expiry, or an entry with no endDate must render cleanly. The placeholder data includes at least one of each, so `npm run build` exercises them (Tasks 2–4).
4. **Unknown project slug:** `/projects/does-not-exist` must return the 404 page, not a 500. Checked with curl in Task 6.
5. **Empty list** (for example no certifications yet): the page shows the existing `EmptyState`, not a blank page or a crash. Each list page keeps the original `items.length > 0 ? … : <EmptyState …/>` pattern (Tasks 3–4).

---

### Task 1: Bootstrap the repo

**Files:**
- Create: everything from the reference checkout except `.git/`, copied into `e:\Projects\Portfolio` (do not overwrite the `docs/` folder)
- Modify: `.gitignore` (add `.superpowers/`), `package.json` (add a `test` script)

**Interfaces:**
- Produces: a working copy with installed `node_modules` and git history.

- [ ] **Step 1:** Copy the reference checkout into `e:\Projects\Portfolio` without its `.git` folder, for example `robocopy <ref> e:\Projects\Portfolio /E /XD .git`. Expected: `app/`, `package.json` and `LICENSE` are present, and `docs/` is unchanged.
- [ ] **Step 2:** Append `.superpowers/` to `.gitignore`. Add the script `"test": "node --test \"tests/**/*.test.ts\""` to `package.json`. Add `"tests"` to the `exclude` array in `tsconfig.json`, so Next's type check ignores the tests' `.ts` import extensions.
- [ ] **Step 3:** Run `npm install`. Expected: exit code 0. If `sharp@0.32` fails to build on Node 26, remove `sharp` from dependencies (Next 14 falls back without it) and rerun.
- [ ] **Step 4:** `git init`, then `git add -A`, then `git commit -m "chore: import victoreke.com (MIT) as base"`. Use the commit attribution from the session.

---

### Task 2: Local content layer and Home/About/Projects without Sanity

**Files:**
- Create: `app/data/profile.ts`, `app/data/jobs.ts`, `app/data/projects.ts`, `app/data/usage.ts`, `app/utils/content.ts`, `app/components/shared/Paragraphs.tsx`, `tests/content.test.ts`, placeholder images under `public/images/` (plus `public/resume.pdf` placeholder)
- Modify: `types/index.ts`, `app/utils/date.ts`, `app/page.tsx`, `app/about/page.tsx`, `app/projects/page.tsx`, `app/projects/[project]/page.tsx`, `app/components/pages/Job.tsx`, `app/components/pages/Usage.tsx`, `app/data/social.ts`, `next.config.js`, `package.json`, `app/components/global/Navbar.tsx`, `app/components/global/MobileMenu.tsx`, `app/components/global/Footer.tsx`, `app/not-found.tsx`, `app/components/shared/NotFound.tsx`
- Delete: `app/blog/`, `app/photos/`, `app/studio/`, `app/api/`, `schemas/`, `sanity.config.ts`, `lib/` (all of it), `app/components/global/Unmount.tsx`, `app/components/pages/{Heroes,Posts,FeaturedPosts}.tsx`, `app/components/shared/{CustomPortableText,CustomPortableTextFavicon,PortableImage,CodeBlock,Comments,Quiz,Table,YoutubeIframe,SharePost,Buymeacoffee,EasterEgg,Clipoboard,Accordion,HashScroll,ImageComponent}.tsx`, `app/components/widgets/`, `app/styles/prism.css` (and its import), `app/utils/{readTime,get-youtubeId}.ts`, and `public/{sanity.png,site.png,studio.png,cool_dodge.gif,yeah-right.png}`. Before deleting each item, grep for imports of it. Keep anything still imported.

**Interfaces:**
- Produces, in `types/index.ts` (replacing the Sanity-shaped types; delete `PostType`, `HeroeType`, `Table*`, `Quiz*`):
  - `ProfileType = { fullName: string; headline: string; shortBio: string; location: string; email: string; resumeURL: string; resumeViewURL?: string; profileImage: { image: string; alt: string }; fullBio: string[] }`
  - `TimelineEntry = { name: string; role: string; logo?: string; url?: string; startDate: string; endDate?: string; description: string }`
  - `ProjectType = { slug: string; name: string; tagline: string; logo?: string; projectUrl?: string; repository?: string; coverImage?: { image: string; alt: string }; description: string[] }`
  - `UsageSection = { title: string; items: { name: string; url: string; note?: string }[] }`
- Produces, in `app/data/`: `profile: ProfileType`, `jobs: TimelineEntry[]`, `projects: ProjectType[]`, `usage: UsageSection[]`
- Produces, in `app/utils/content.ts`: `sortNewest<T>(items: T[], date: (item: T) => string): T[]` (returns a new array sorted by date descending and leaves the input unchanged) and `formatMonthYear(date: string): string` (`"2024-09"` and `"2024-09-01"` both give `"Sep 2024"`)
- Produces, in `app/components/shared/Paragraphs.tsx`: `Paragraphs({ items }: { items: string[] })`, rendering each item as `<p className="mt-2 mb-6">` (the same class as the old Portable Text `normal` block)

- [ ] **Step 1: Write the failing test** `tests/content.test.ts`:

```ts
process.env.TZ = "America/Los_Angeles"; // a timezone west of UTC catches off-by-one dates
import { test } from "node:test";
import assert from "node:assert/strict";
import { sortNewest, formatMonthYear } from "../app/utils/content.ts";
import { formatDate } from "../app/utils/date.ts";
import { projects } from "../app/data/projects.ts";
import { jobs } from "../app/data/jobs.ts";

test("formatDate does not shift the day west of UTC", () => {
  assert.equal(formatDate("2024-09-01"), "Sep 1, 2024");
});
test("formatMonthYear handles YYYY-MM and YYYY-MM-DD", () => {
  assert.equal(formatMonthYear("2024-09"), "Sep 2024");
  assert.equal(formatMonthYear("2024-09-01"), "Sep 2024");
});
test("sortNewest sorts descending without mutating", () => {
  const input = [{ d: "2022-01" }, { d: "2024-05" }, { d: "2023-03" }];
  assert.deepEqual(sortNewest(input, (x) => x.d).map((x) => x.d), ["2024-05", "2023-03", "2022-01"]);
  assert.equal(input[0].d, "2022-01");
});
test("project slugs are unique and url-safe", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
});
test("every job date parses", () => {
  for (const j of jobs) for (const d of [j.startDate, j.endDate].filter(Boolean))
    assert.ok(!Number.isNaN(Date.parse(d!)), `${j.name}: bad date ${d}`);
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, because `app/utils/content.ts` and the data files don't exist yet.
- [ ] **Step 3:** Implement the types, `content.ts`, and the `timeZone: "UTC"` fix in `formatDate`. Create the data files with placeholder content: `fullName: "Your Name"`, and 2 jobs (one with no `endDate`). Use 2 projects: one with `projectUrl`, `repository` and `coverImage`, and one with none of them. Use 2 usage sections. In `social.ts`, keep only GitHub, LinkedIn and X with `https://github.com/your-username`-style URLs. Placeholder images are simple neutral PNGs (`public/images/placeholder.png`, plus `public/logo.png` replaced with a neutral 70×70 initials mark), created by any means available.
- [ ] **Step 4:** Run `npm test`. Expected: all 5 tests PASS.
- [ ] **Step 5: Rewire the pages.** Replace every `sanityFetch(...)` with an import from `app/data`. Keep all JSX and class names exactly. In detail:
  - `app/page.tsx`: use `profile.headline` and `profile.shortBio`.
  - `Job.tsx`: map `sortNewest(jobs, j => j.startDate)`, and change `job.jobTitle` to `job.role`. Its markup is extracted in Task 3, so leave it inline for now.
  - About page: `fullBio` goes through `<Paragraphs>`. The "View Résumé" link uses `profile.resumeViewURL ?? profile.resumeURL`, and the download href is `profile.resumeURL` with a `download` attribute (drop the `?dl=` Sanity param). Remove `<Heroes />`. Remove `placeholder="blur"` and `blurDataURL` from images.
  - `Usage.tsx`: render each section as the same `h3` markup and each item as the same favicon `RefLink` markup that `CustomPortableTextFavicon` produced (copy its classes).
  - Projects list: use `projects`. Projects detail: add `generateStaticParams` from `projects`, `export const dynamicParams = false`, and call `notFound()` when the find returns undefined. The description goes through `<Paragraphs>`.
  - Navbar, MobileMenu and Footer: remove the `UnmountStudio` wrapper and the Blog and Photos links (new links come in Task 5).
  - Footer: remove the Sanity "Built with" item.
  - `NotFound.tsx`: remove `<FeaturedPosts />` and its grid wrapper.
  - `not-found.tsx`: the description no longer mentions victoreke.com or featured posts.
  - `next.config.js`: remove the `cdn.sanity.io` pattern.
  - `package.json`: remove `@giscus/react`, `@sanity/*`, `next-sanity`, `sanity`, `styled-components`, `@portabletext/react`, `react-refractor`, `@types/refractor`. Then run `npm install`.
- [ ] **Step 6:** Run `npm run build`. Expected: lint and build pass. The route list shows `/`, `/about`, `/projects` and the two `/projects/<slug>` pages, with no blog, photos or studio routes. Also run `grep -rn "sanity" app types next.config.js package.json -i`. Expected: no matches.
- [ ] **Step 7:** Commit with the message `feat: replace Sanity with local content files`.

---

### Task 3: Shared timeline + Activities page

**Files:**
- Create: `app/components/shared/Timeline.tsx`, `app/data/activities.ts`, `app/activities/page.tsx`
- Modify: `app/components/pages/Job.tsx`, `tests/content.test.ts`

**Interfaces:**
- Consumes: `TimelineEntry`, `sortNewest`, `formatDate`, `EmptyState`, `Slide`, `PageHeading`, `RefLink`
- Produces: `Timeline({ items, fallbackIcon }: { items: TimelineEntry[]; fallbackIcon: React.ReactNode })`, and `activities: TimelineEntry[]` in `app/data/activities.ts`

- [ ] **Step 1:** Add the test `"every activity date parses"` to `tests/content.test.ts`. It mirrors the job date test, using `activities` from `../app/data/activities.ts`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL, because `activities.ts` doesn't exist yet.
- [ ] **Step 3:** Move the grid and item markup from `Job.tsx` into `Timeline.tsx` without changing any class strings. It renders the items sorted newest first by `startDate`.
  - When `logo` is missing, the 80×80 logo box shows `fallbackIcon` at `text-3xl text-zinc-500` instead of the `<Image>`.
  - When `url` is missing, the box is a `<div>` with the same classes instead of a `RefLink`.
  - `Job.tsx` keeps its section heading and EmptyState, and renders `<Timeline items={jobs} fallbackIcon={<RiBriefcase3Fill />} />`.
  - Create `activities.ts` with 2 placeholder entries: one with logo, url and endDate, and one with none of them.
- [ ] **Step 4:** Create `app/activities/page.tsx`. It renders `<main className="max-w-7xl mx-auto md:px-16 px-6">`, then `<PageHeading title="Extracurricular Activities" description="…placeholder…" />`, then `<Slide delay={0.1}>`. Inside, show `Timeline` with fallback icon `HiUserGroup` when there are activities, otherwise `<EmptyState value="Activities" />`. Add `metadata` with the title `Activities | Your Name`.
- [ ] **Step 5:** Run `npm test`, then `npm run build`. Expected: all tests pass, and the build lists `/activities`.
- [ ] **Step 6:** Commit with the message `feat: add activities page using shared timeline`.

---

### Task 4: Certifications page

**Files:**
- Create: `app/data/certifications.ts`, `app/certifications/page.tsx`
- Modify: `types/index.ts`, `app/components/shared/RefLink.tsx`, `tests/content.test.ts`

**Interfaces:**
- Consumes: `sortNewest`, `formatMonthYear`, `PageHeading`, `Slide`, `EmptyState`, `RefLink`
- Produces: `CertificationType = { name: string; issuer: string; issuerLogo?: string; issueDate: string; expiryDate?: string; credentialId?: string; credentialUrl?: string }`, and `certifications: CertificationType[]`

- [ ] **Step 1:** Add tests to `tests/content.test.ts`:
  - `"every certification date parses"`, covering issueDate and expiryDate.
  - `"credential URLs are absolute https"`: every present `credentialUrl` matches `/^https:\/\//`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL, because `certifications.ts` doesn't exist yet.
- [ ] **Step 3:** Add `CertificationType`. Create `certifications.ts` with 3 placeholders:
  - one with `credentialUrl: "https://www.credly.com/badges/example?source=linked_in"`, which has a query string on purpose;
  - one with no credential URL and no logo;
  - one with an `expiryDate`.
- [ ] **Step 4:** Change `RefLink` so it passes `href` through unchanged. Drop the `?ref=victoreke.com` suffix.
- [ ] **Step 5:** Create `app/certifications/page.tsx`. Use the Projects list page's `<section className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mb-12">` and its card classes verbatim.
  - The card is a `RefLink` to `credentialUrl` when it's present, otherwise a `<div>` with the same classes.
  - The logo tile is the same `Image` (60×60) or the same fallback tile, with `HiBadgeCheck` in place of the 🪴 emoji (anti-goal: no emoji filler).
  - `h2` = name. The subtitle line is `{issuer} · {formatMonthYear(issueDate)}`, plus ` – Expires {formatMonthYear(expiryDate)}` when there is an expiry date.
  - Sort newest first by `issueDate`. Show `EmptyState value="Certifications"` when the list is empty. Metadata title: `Certifications | Your Name`.
- [ ] **Step 6:** Run `npm test`, then `npm run build`, then `grep -o 'credly.com/badges/example?source=linked_in"' .next/server/app/certifications.html`. Expected: tests pass, and the grep matches, which proves the URL is not corrupted.
- [ ] **Step 7:** Commit with the message `feat: add certifications page`.

---

### Task 5: Navigation, metadata, footer attribution, and personal-content purge

**Files:**
- Modify: `app/components/global/Navbar.tsx`, `app/components/global/MobileMenu.tsx`, `app/components/global/Footer.tsx`, `app/layout.tsx`, `app/about/page.tsx`, `app/projects/page.tsx`, `app/projects/[project]/page.tsx`, `.env.example`, `README.md`
- Create: `app/data/site.ts`

**Interfaces:**
- Produces: `site = { name: string; url: string; description: string; ogImage: string }` in `app/data/site.ts`, with placeholders `"Your Name"`, `"https://example.com"` and `"/images/og.png"`

- [ ] **Step 1:** Navbar and MobileMenu `data` arrays become About `/about` (HiUser), Projects `/projects` (HiBeaker), Certifications `/certifications` (HiBadgeCheck) and Activities `/activities` (HiUserGroup). Desktop items get no icons, as in the original.
- [ ] **Step 2:** In the footer, the copyright reads `Copyright © {site.name} {year} All rights Reserved`. Under it, add `<small className="text-zinc-500">Design by <a href="https://victoreke.com" … className="hover:underline">Victor Eke</a></small>`.
- [ ] **Step 3:** In `layout.tsx` and the metadata on every page, build titles, URLs and OG images from `site`. Delete the `google-site-verification` entry. Render the Umami `<Script>` only when `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set.
- [ ] **Step 4:** Trim `.env.example` to `NEXT_PUBLIC_GITHUB_USERNAME`, `NEXT_PUBLIC_GITHUB_JOIN_YEAR` and `NEXT_PUBLIC_UMAMI_WEBSITE_ID`. Replace `README.md` with a short README covering: run with `npm install` and `npm run dev`; edit content in `app/data/*`; put images in `public/images`; and credit "Based on victoreke.com by Victor Eke (MIT)".
- [ ] **Step 5:** Run `grep -rniE "victor|evavic|eke\b|cloudinary|IzcWMgn5" app types public README.md .env.example --exclude-dir=font`. Expected: only the footer attribution line and README credit match.
- [ ] **Step 6:** Run `npm run build`. Expected: the build passes.
- [ ] **Step 7:** Commit with the message `feat: owner metadata, new nav, attribution footer`.

---

### Task 6: End-to-end verification

**Files:** none (fixes only if a check fails)

- [ ] **Step 1:** Run `npm run build && npm start` (in the background), then `curl -s -o /dev/null -w "%{http_code}\n"` for each of `/`, `/about`, `/projects`, `/projects/<first-slug>`, `/certifications`, `/activities` and `/projects/does-not-exist`. Expected: 200 ×6, then 404.
- [ ] **Step 2:** Open each page in a browser at desktop width and at 375px width, in dark and in light mode. Compare Home, About and Projects with victoreke.com. Expected: the same fonts, spacing, colours and animations; the mobile menu lists the 4 links; the new pages look like native pages of the same site.
- [ ] **Step 3:** Run `npm test`. Expected: all pass.
- [ ] **Step 4:** Commit any fixes with the message `fix: verification fixes`.
