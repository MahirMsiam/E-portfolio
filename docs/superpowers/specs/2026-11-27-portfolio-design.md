# Personal portfolio: design

Date: 2026-11-27 · Status: draft for approval

## Intent

A personal portfolio site that looks **exactly** like victoreke.com (same layout, components, fonts, colours, animations, dark/light theme). Only the content is different: it's the owner's, not Victor Eke's. Two new pages are added: Certifications and Extracurricular Activities. Content lives in local files in the repo, not in a CMS.

## Goals

- The UI matches victoreke.com pixel for pixel on the pages that are kept.
- Pages: **Home, About, Projects (list + detail), Certifications, Extracurricular Activities**.
- All content is edited in plain files inside the repo. No account or external service is needed to run it.
- New pages are built only from the original's existing styles and components, so they look native.

## Non-goals

- No Blog, Photos, Sanity Studio, comments (giscus), quiz/table/YouTube widgets, Buy-me-a-coffee or revalidate API.
- No Next.js 15 or other major upgrades. Stay on the repo's Next 14 stack. Upgrading is a separate job.
- No new visual design work.

## Anti-goals (a failure even if it works)

- Anything that looks "AI-generated" or generic: new colours, new fonts, new card styles, gradients, emoji filler.
- Any of Victor's personal content left in: name, bio, logo, OG images, socials, analytics IDs, Google verification tag, Cloudinary URLs.

## Constraints

- **MIT licence:** keep `LICENSE`, and put a visible "link back to victoreke.com" in the footer (the author's stated condition).
- **Fonts:** the owner decided to use the font files shipped in the repo (`app/assets/font/`) as they are: Incognito, GitLab Mono, plus Inter from Google Fonts. Note: Incognito is a commercial typeface (Displaay), and the repo's MIT licence covers the code, not necessarily the font files. The owner was told and accepted this.
- Windows dev machine. Target host is Vercel (as the original).

## Approaches considered

1. **Clone the original repo, remove Sanity, add 2 pages. (Chosen.)** Every pixel is the original's. Least work. Keeps the slightly old Next 14 dependencies.
2. Fresh Next 15 app, port the components over. Newer stack, but much more work and visual drift is likely. Rejected because "exact UI" is the top requirement.
3. Keep Sanity. Rejected by the owner, who wants local files.

## Design

### Starting point

Clone `github.com/evavic44/victoreke.com` (main) into `e:\Projects\Portfolio`. Start fresh git history with a first commit noting the source.

### Content files (replace Sanity)

All in `app/data/`, typed with the existing types in `types/index.ts` (Sanity-only fields such as `lqip` are dropped and `_id` becomes plain ids):

| File | Holds | Replaces |
|---|---|---|
| `profile.ts` | fullName, headline, shortBio, location, email, resume path, profile image path + alt, fullBio (array of paragraphs), resume "view" URL | `profileQuery` |
| `jobs.ts` | name, jobTitle, logo, url, description, startDate, endDate? | `jobQuery` |
| `projects.ts` | slug, name, tagline, logo, projectUrl?, repository?, coverImage?, description (paragraphs) | `projectsQuery`, `singleProjectQuery` |
| `usage.ts` | sections `{ title, items: { name, url, note? }[] }` | `profile.usage` rich text |
| `certifications.ts` | name, issuer, issuerLogo, issueDate, expiryDate?, credentialId?, credentialUrl? | new |
| `activities.ts` | title, organization, role, logo?, url?, startDate, endDate?, description | new |
| `social.ts` | already local, just replace links with the owner's | none |

Images go in `public/images/...` and are referenced by path. Résumé PDF goes in `public/`.

Rich text (Portable Text) becomes paragraph arrays rendered as `<p>` with the same classes. `usage.ts` renders with the same markup and favicon links that `CustomPortableTextFavicon` produces today.

### Pages

- **Home**: unchanged layout. Headline/bio come from `profile.ts`, then social links, contribution graph (`NEXT_PUBLIC_GITHUB_USERNAME` / `_JOIN_YEAR` in `.env.local`), then Work Experience from `jobs.ts`. HeroSvg stays (it's a generic illustration).
- **About**: unchanged layout: bio, photo, résumé buttons, email, Usage. **Heroes** section is removed (owner's call to re-add).
- **Projects** list and `/projects/[slug]` detail: unchanged. The detail page uses `generateStaticParams` from `projects.ts` and returns `notFound()` for unknown slugs.
- **Certifications** (`/certifications`, new): `PageHeading` + the **Projects card grid** markup (logo tile + title + subtitle). Title = cert name, subtitle = "Issuer · Month Year". The card links out to `credentialUrl` (via `RefLink`) when present.
- **Extracurricular** (`/activities`, nav label "Activities"): `PageHeading` + the **Work Experience timeline** markup (logo box, title, role, date range with "Present", description). This means extracting the rendering of `Job.tsx` into a shared timeline component that both Home and Activities use.

### Global

- Navbar + MobileMenu links: About, Projects, Certifications, Activities (MobileMenu icons are picked from the existing `react-icons/hi` set).
- Footer: drop the Sanity logo from "Built with", owner's name in the copyright, add the attribution link to victoreke.com.
- `layout.tsx` and each page's `metadata`: owner's name, description, URL and OG image. Remove the Google verification tag. Umami script stays only if `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set.
- `public/logo.png`: the owner supplies one. Until then a placeholder is used.
- Delete: `app/blog`, `app/photos`, `app/studio`, `app/api/revalidate`, `schemas/`, `sanity.config.ts`, `lib/sanity.*`, `lib/env.api.ts`, Unmount (studio-only) and unused shared components. Remove the Sanity, giscus, `@portabletext/react`, `react-refractor` and `styled-components` deps if nothing uses them any more. Remove `cdn.sanity.io` from `next.config.js`.

### Done when

- `npm run build` passes (it runs `next lint` too).
- Every page renders locally in dark and light mode with no leftover "Victor"/"Eke" strings (checked with a grep) and no Sanity imports.
- Side-by-side check of Home/About/Projects against victoreke.com shows the same look.

## Left to the builder

- Exact placeholder content until the owner fills in real data. Use obvious placeholders ("Your Name") so leftovers are easy to grep.
- Which unused shared components can be deleted safely.
- Sort order: jobs, certs and activities sort newest first by date.
