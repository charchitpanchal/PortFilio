# Charchit Panchal — Developer Portfolio

Interactive, light-theme 3D software engineering and AI/ML developer portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Motion**, and **Lucide React**.

## Features

- **Floating Glassmorphism Navigation**: Smooth scrolling, active section tracking via `IntersectionObserver`, accessible mobile menu, and direct Resume download.
- **Interactive 3D Hero Core**: Lazy-loaded Three.js / React Three Fiber centerpiece with pointer tracking, subtle rotation, mobile DPR scaling, WebGL error boundary fallback, and `prefers-reduced-motion` support.
- **Verified Engineering & AI Projects**: Showcases **API Monitor**, **AI Dependency (DependencyGuard AI)**, and **Defect Prediction** with interactive 3D-tilt cards and direct GitHub repository links.
- **Zero-Backend Contact**: Direct `mailto:` action, one-click Copy Email with live-region feedback, and GitHub / LinkedIn links (no forms, EmailJS, or API keys).

## Project Structure

```text
├── public/
│   ├── previews/                     # Project architecture preview placeholders
│   ├── Charchit_Panchal_Java_Resume_v3.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AboutSkills.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroScene.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Projects.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   ├── test/
│   │   ├── App.test.tsx
│   │   └── setup.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Testing & Production Build

```bash
# Run unit/component tests
npm test

# Type-check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Deployment

This is a static Vite SPA (`dist/`). You can deploy it to **GitHub Pages**, **Vercel**, or **Netlify**:

- **Vercel / Netlify**: Connect the GitHub repository, set Build Command to `npm run build`, and Output Directory to `dist`.
- **GitHub Pages**: Build `dist/` and publish via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`), setting `base` in `vite.config.ts` if hosted at `/<repo-name>/`.
