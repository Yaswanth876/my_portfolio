# Yaswanth V | Portfolio

A single-page portfolio of AI and web projects, education, experience and credentials. React 19 runs on Vite 7 with Tailwind CSS 4, Lucide icons and EmailJS.

## Local setup

From the yaswanth-portfolio directory, use Node.js 22.12+ and npm. Run npm ci, then npm run dev and open the printed URL.

## Scripts

- npm run dev starts the development server.
- npm run lint checks JavaScript and JSX with ESLint.
- npm run build produces dist/.
- npm run preview serves the production build locally.

## Deployment

In Vercel, set the root directory to yaswanth-portfolio, choose Vite, build with npm run build and publish dist. Sections use in-page navigation. The production domain is https://yaswanthv.vercel.app.

## Contact setup

Copy .env.example to .env.local and fill in the three public EmailJS settings described in TODO.md. Restart Vite. Without configuration visitors can use the email link.
