# Pranav Salunkhe — Portfolio
Responsive portfolio built with Next.js, React, TypeScript and Tailwind CSS. Configured for static export and GitHub Pages.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Before publishing
1. Add your latest resume PDF at `public/Pranav-Salunkhe-Resume.pdf`.
2. Verify project details and repository links.
3. Add the College Examination Management System repository link once it is public.
4. This config assumes the repository is `pranavsalunkhe002.github.io` (root domain deployment).

## Build
```bash
npm run build
```
Static output is generated in `out/`.

## GitHub Pages
Push to `main`, then open repository Settings → Pages and select **GitHub Actions** as the deployment source. The included workflow builds and publishes the static site.
