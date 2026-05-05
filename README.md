# Ajmal Faris — Portfolio

A fully animated personal portfolio website built with **React + Vite**.  
All animations are pure CSS keyframes + vanilla JS (IntersectionObserver, requestAnimationFrame).

---

## Project Structure

```
portfolio/
├── index.html                  # HTML shell / Vite entry
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Root component
    ├── data/
    │   └── resumeData.js       # ALL resume content (single source of truth)
    ├── hooks/
    │   ├── useScrollReveal.js  # IntersectionObserver for .reveal elements
    │   └── useSkillBars.js     # Triggers skill bar fill animation on scroll
    ├── styles/
    │   ├── variables.css       # CSS custom properties / design tokens
    │   └── global.css          # Reset, base styles, shared keyframes, buttons
    └── components/
        ├── Cursor.jsx / .css         # Custom glowing dot + trailing ring cursor
        ├── ParticleCanvas.jsx / .css # Live particle network canvas (background)
        ├── Loader.jsx / .css         # Full-screen loading screen
        ├── Navbar.jsx / .css         # Frosted-glass fixed navbar
        ├── Hero.jsx / .css           # Two-column hero + 3D floating card
        ├── Marquee.jsx / .css        # Infinite scrolling marquee strip
        ├── Skills.jsx / .css         # Animated skill bars + tech chip cloud
        ├── Experience.jsx / .css     # Vertical timeline
        ├── Projects.jsx / .css       # Project cards grid
        ├── Education.jsx / .css      # Degree, certs & language badges
        ├── Contact.jsx / .css        # Contact cards + ripple avatar
        └── Footer.jsx / .css         # Footer
```

---

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → Open http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Customisation

All resume content lives in **one file**: `src/data/resumeData.js`  
Edit it to update name, skills, projects, experience, etc. — the UI reflects changes instantly.

Design tokens (colours, fonts, spacing, radii) are in `src/styles/variables.css`.

---

## Features

| Feature | Implementation |
|---|---|
| Loading screen | `Loader.jsx` — fades out after 2.2s |
| Custom cursor | `Cursor.jsx` — rAF loop, glowing dot + lagging ring |
| Particle network | `ParticleCanvas.jsx` — Canvas 2D, 90 particles |
| Shimmer hero name | CSS `gradShift` keyframe on background-position |
| 3D floating card | CSS `float3d` keyframe with rotateX/Y |
| Scroll reveal | `useScrollReveal` hook — IntersectionObserver |
| Skill bars | `useSkillBars` hook — width transition on scroll entry |
| Infinite marquee | CSS `marquee` keyframe on duplicated list |
| Project hover sweep | CSS `::before` pseudo-element, left: -100% → 0 |
| Ripple rings | CSS `rippleExpand` keyframe, staggered delays |
| Floating languages | CSS `langFloat` keyframe, staggered delays |
| Noise overlay | `body::before` SVG feTurbulence data-URI |
| Custom scrollbar | `::-webkit-scrollbar` gradient thumb |
