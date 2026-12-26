# Vladyslav Petruk - Frontend Portfolio

Personal dark CLI-inspired portfolio website showcasing my frontend development projects, commercial experience, technical skills, and contact details.

## Live Website

https://kavaakari.github.io/

## Tech Stack

HTML5 · CSS3 · Sass / SCSS (7-1) · JavaScript (ES6+) · BEM · Vite · Git · GitHub Pages

## Features

- Dark Linux/CLI-inspired UI featuring a `~/developer.json` card, an interactive terminal (`--stack`, `--status`, `--contact`, `clear`), and a live viewport size indicator.
- Mobile-first responsive layout (from 320px to ultrawide) with fluid typography and spacing.
- Accessible mobile burger menu (`aria-expanded`, Escape key / outside-click close, body scroll lock).
- Typewriter text animation.
- Project filtering (`all`, `--commercial`, `--personal`) with live demos and source code links.
- Work experience styled as a `git log` history and structured technical skills section.
- One-click email copy button and direct access to the PDF resume.
- Configured favicons (SVG, ICO, Apple Touch Icon) and Open Graph / Twitter Card metadata.

## Featured Projects

**Little Learners** — Responsive 6-page educational site built with HTML5, modular Sass (7-1), BEM, Vanilla JS, Swiper, and Vite. Features custom card filtering, native `<dialog>` modals, a burger menu, and scroll-reveal animations (`IntersectionObserver`).

[Live Demo](https://kavaakari.github.io/little-learners/) | [Source Code](https://github.com/Kavaakari/little-learners)

**Aurora Craft** — Commercial responsive landing page built from a Figma design with HTML5, SCSS (7-1), BEM, and Vanilla JS, featuring interactive navigation, modal windows, and a custom FAQ accordion.

[Live Demo](https://kavaakari.github.io/aurora-craft/) | [Source Code](https://github.com/Kavaakari/aurora-craft)

## Project Structure

```text
├── index.html          # Main HTML entry point & SEO/OG metadata
├── package.json        # Dependencies and Vite/deploy scripts
├── vite.config.js      # Vite configuration (base: '/')
├── public/
│   ├── cv/             # PDF resume
│   └── image/
│       ├── favicons/   # SVG, ICO, and Apple Touch Icon
│       ├── icons/      # SVG icons
│       ├── logo/       # Logo SVG
│       ├── projects/   # Project previews (WebP)
│       └── og-preview.webp
└── src/
    ├── fonts/          # Local web fonts
    ├── scripts/        # Modular Vanilla JS
    └── scss/           # Modular Sass/SCSS (7-1 architecture)
```

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

- `npm run dev` — start the local development server
- `npm run build` — build the production bundle into `dist/`
- `npm run preview` — preview the production build locally
- `npm run deploy` — build and deploy `dist/` to GitHub Pages

## Contact

- **GitHub:** https://github.com/Kavaakari
- **LinkedIn:** https://www.linkedin.com/in/vladyslav-petruk-ua/
- **Email:** vlad.petruk9@gmail.com