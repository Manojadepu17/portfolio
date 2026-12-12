# Adepu Manoj — Developer Portfolio

A modern, responsive, recruiter-friendly personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. All personal content is centralized in a single data file for effortless maintenance.

## Features

- **Dark & Light Themes**: Persists preference in `localStorage` (`portfolio-theme`) and respects system color-scheme preference on first visit.
- **Interactive Hero Section**: Animated gradient backdrop, lazy-loaded `tsParticles` canvas, typing role animation (`react-type-animation`), and social links.
- **Sticky Navigation & Scroll Spy**: Smooth-scrolling single-page navigation with active section highlighting and a responsive mobile drawer.
- **Categorized Technical Skills**: Clean glassmorphism cards organized by domain without arbitrary proficiency percentages.
- **Projects & Spring-Animated Modal**: Featured engineering projects with verified GitHub/Live Demo links and an accessible, keyboard-navigable detail modal (Escape key, outside click, and close button).
- **Experience & Education Timelines**: Vertical timelines with gradient connecting lines and animated pulse indicators.
- **Certifications & Contact**: Verified credentials and direct-action contact cards (`mailto:`, `tel:`, LinkedIn, GitHub).
- **Custom 404 Page**: Client-side routing via React Router with a fallback 404 view.
- **Accessibility & Performance**: Semantic HTML, visible focus indicators, `prefers-reduced-motion` support, and lazy-loaded heavy components.

## Technology Stack

- **Framework**: React 19 + Vite 8 (JavaScript)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion
- **Routing**: React Router (`react-router-dom`)
- **Icons**: React Icons (`react-icons`)
- **Particles**: `@tsparticles/react`, `@tsparticles/slim`
- **Typing Effect**: `react-type-animation`

## Project Folder Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── GlassCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── NotFound.jsx
│   │   ├── ParticleBackground.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SectionHeading.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/
│   │   └── portfolio.js
│   ├── hooks/
│   │   ├── useScrollSpy.js
│   │   └── useTheme.js
│   ├── sections/
│   │   ├── AboutSection.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── SkillsSection.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

## Installation

1. Clone or open the project directory.
2. Install dependencies:

```bash
npm install
```

## Development Commands

Start the local development server:

```bash
npm run dev
```

Run the linter:

```bash
npm run lint
```

## Production Build

Build the optimized production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## GitHub Pages Deployment

This project is configured for automated deployment to **GitHub Pages** via `.github/workflows/deploy.yml`:

- **Live URL**: `https://manojadepu17.github.io/portfolio/`
- Every push to `main` automatically builds the production bundle and deploys it to GitHub Pages.
- `vite.config.js` sets `base: '/portfolio/'` so all assets and routes resolve properly on GitHub Pages.

## Updating Personal Information

All personal data—including name, bio, career objective, skills, projects, experience, education, certifications, and contact links—is stored in:

```text
src/data/portfolio.js
```

Edit `portfolioData` in that file and the entire site updates automatically.

## Adding or Replacing Resume and Profile Image

### Resume (`resume.pdf`)

1. Place your PDF resume at `public/resume.pdf`.
2. Open `src/data/portfolio.js` and set:

```js
resumeUrl: '/resume.pdf',
```

The **Download Resume** button in the Hero section will automatically appear and link to `/resume.pdf`.

### Profile Image (`profile.jpg`)

1. Place your photo at `public/profile.jpg` (or import it from `src/assets/`).
2. Open `src/data/portfolio.js` and set:

```js
profileImage: '/profile.jpg',
```

When `profileImage` is `null`, the Hero section displays a styled `AM` monogram avatar.
