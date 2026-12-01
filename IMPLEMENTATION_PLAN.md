# Portfolio Website — Complete Redesign & Upgrade Implementation Plan

## 1. Repository Audit Summary

- **Current State (`d:\MyDownloads\PortFilio-main\PortFilio-main`)**:
  - Static multi-page HTML/CSS/JS site (`index.html`, `about.html`, `projects.html`, `contact.html`, `styles.css`, `script.js`).
  - Missing `profile.jpg` asset referenced by `index.html`.
  - Broken `.page-link` JS fade/redirect interceptor in `script.js` that breaks `Ctrl/Cmd+Click` and risks blank pages on browser Back-Forward Cache (bfcache).
  - Dead CSS/JS selectors (`#preloader`, `.reveal`, `.tilt-card`, `.bg-orb`, `.floating`, `.project-thumb`).
  - EmailJS CDN and public/service/template IDs hardcoded on `contact.html` and `script.js`.
  - Outdated management system projects (`ATM`, `Student`, `Employee`) with no repository links.
  - Two PDF resumes in root: `Charchit_Panchal_Java_Resume_v3.pdf` (active download) and `Resume (1).pdf` (unlinked draft with `MMM - Present` placeholders and `Trading_Bot` description mismatch).
- **Verified Project Repositories (`github.com/charchitpanchal`)**:
  1. `api-moniter`: AI-powered API monitoring and incident management platform (FastAPI, PostgreSQL, SQLAlchemy, Alembic, Redis, APScheduler, Scikit-learn IsolationForest, React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, Recharts). No screenshot or live demo URL in repo.
  2. `ai-dependency-analysis` (DependencyGuard AI): Time-aware & dependency-contextual ML for PyPI supply-chain threat intelligence (Python 3.13, FastAPI, Next.js 14, NetworkX, Scikit-learn Random Forest, SHAP, Google OSV, Three.js / R3F). No screenshot or live demo URL in repo.
  3. `DefectPrediction` (Java Defect Prediction System): Hybrid Java source-code vulnerability & defect analysis (Python, FastAPI, CodeBERT, Static Analysis, Java, JavaScript, HTML, CSS). No screenshot or live demo URL in repo.

## 2. Target Architecture

- **Stack**: React 18/19 + Vite + TypeScript + Tailwind CSS v4 + Three.js + `@react-three/fiber` + `@react-three/drei` + `motion` (`motion/react`) + `lucide-react`.
- **Single-Page Responsive Architecture**:
  - `src/components/Navbar.tsx`: Floating glassmorphism navbar (`Home`, `About`, `Skills`, `Projects`, `Contact`, `Resume`) with active section highlighting via `IntersectionObserver`, smooth scrolling, and accessible mobile menu drawer.
  - `src/components/Hero.tsx` + `src/components/HeroScene.tsx` (lazy-loaded): Light-theme futuristic hero for **Charchit Panchal** (`Software Engineer | AI & ML Developer`), Explore Projects & Download Resume CTAs, GitHub/LinkedIn links, and an interactive 3D geometric tech core (Three.js / R3F) with cursor tracking, subtle rotation, float, and `prefers-reduced-motion` + mobile DPR optimization.
  - `src/components/AboutSkills.tsx`: Verified VIT Vellore Integrated M.Tech summary and 6 categorized skill groups (`Programming Languages`, `Frontend Development`, `Backend Development`, `Artificial Intelligence and Machine Learning`, `Databases`, `Developer Tools`).
  - `src/components/Projects.tsx` + `src/components/ProjectCard.tsx`: Interactive 3D-tilt cards for `API Monitor`, `AI Dependency`, and `Defect Prediction`, featuring verified tech stacks, key features, clearly marked visual preview placeholders (reporting missing screenshots), and GitHub links.
  - `src/components/Contact.tsx`: No EmailJS/forms; `mailto:charchitpanchal1302@gmail.com?subject=...` button, Copy Email button with accessible live feedback, GitHub, and LinkedIn links.
  - `src/components/Footer.tsx`: Minimal light-theme footer with quick section links and copyright.
  - `src/data/portfolioData.ts`: Single source of truth for verified profile, skills, projects, and contact info.
- **Assets & Documentation**:
  - `public/Charchit_Panchal_Java_Resume_v3.pdf`: Served cleanly for Resume download (originals preserved in repo).
  - `public/favicon.svg`: Custom geometric SVG favicon.
  - `index.html`: SEO metadata, Open Graph tags, Inter & Space Grotesk Google Fonts.
  - `README.md` & `.gitignore`: Comprehensive setup, architecture, and deployment docs.

## 3. Verification Plan

- Type-check (`tsc -b`), unit/component tests (`vitest` + `@testing-library/react`), production build (`vite build`), and live browser verification across desktop, tablet, and mobile viewports (checking 3D rendering, navigation, mailto/copy-email, resume download, accessibility, and zero console errors).
