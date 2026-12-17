# Yaswanth V | Portfolio

A single-page portfolio of AI and web projects, education, experience and credentials. React 19 runs on Vite 7 with Tailwind CSS 4 and Lucide icons.

## Local setup

From the yaswanth-portfolio directory, use Node.js 22.12+ and npm. Run npm ci, then npm run dev and open the printed URL.

## Scripts

- npm run dev starts the development server.
- npm run lint checks JavaScript and JSX with ESLint.
- npm run build produces dist/.
- npm run preview serves the production build locally.

## Deployment

In Vercel, set the root directory to yaswanth-portfolio, choose Vite, build with npm run build and publish dist. Sections use in-page navigation. The production domain is https://yaswanthv.vercel.app.

## GitHub stats

The site renders a static snapshot from `src/data/github-stats.json`. The daily **Refresh GitHub stats** workflow uses the automatic GitHub Actions token. Enable Actions and allow the workflow to write to the default branch. Run it manually from **Actions → Refresh GitHub stats → Run workflow** for the first sync.

For local or Vercel build-time refreshes, open GitHub **Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token (classic)**. Set an expiration and select only the read-only `read:user` scope. No repository write scope is needed for fetching public data.

- Locally, add `GITHUB_TOKEN=your_token` to the ignored root `.env` file. Run `npm run stats` to refresh or `npm run build` to refresh and build.
- In Vercel, add `GITHUB_TOKEN` under **Project Settings → Environment Variables** for Production and redeploy. Leave it unset to use the workflow's committed snapshot.
- Never use a `VITE_` prefix or commit the token. A missing token or failed request keeps the previous snapshot.
