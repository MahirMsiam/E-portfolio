# Portfolio

My personal portfolio, built with Next.js and Tailwind CSS.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in your GitHub username and join year
npm run dev                  # http://localhost:3000
```

## Editing content

All content lives in `app/data/`:

| File | What it holds |
| --- | --- |
| `site.ts` | Site name, URL, description, OG image |
| `profile.ts` | Headline, bios, location, email, photo, résumé |
| `social.ts` | Social links on the home page |
| `jobs.ts` | Work experience |
| `projects.ts` | Projects (`slug` becomes `/projects/<slug>`) |
| `certifications.ts` | Certifications |
| `activities.ts` | Extracurricular activities |
| `usage.ts` | Tools and technologies on the About page |

Images go in `public/images/`, the résumé in `public/resume.pdf`, the site icon in `app/icon.png` and the nav logo in `public/logo.png`.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: lint and build for production
- `npm test`: check content helpers and data files

## Credits

Based on [victoreke.com](https://victoreke.com) by Victor Eke ([source](https://github.com/evavic44/victoreke.com), MIT licence; see `LICENSE`).
