# Gowtham B — Data Analyst Portfolio

A premium, dark-themed, fully responsive portfolio built with **Vite + React**
(no UI frameworks — just React, hand-written CSS3, and vanilla component logic).
All content is extracted directly from the provided resume; nothing was invented.

## Getting started

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Project structure

```
portfolio/
├── index.html              # HTML shell, SEO meta tags, font links
├── package.json
├── vite.config.js
├── public/
│   └── assets/
│       ├── images/         # profile photo + IPL dashboard screenshots
│       └── resume/resume.pdf
└── src/
    ├── main.jsx             # React entry point
    ├── App.jsx               # assembles all sections
    ├── index.css              # design tokens, reset, shared utilities
    ├── data/resumeData.js       # single source of truth — all resume content
    ├── hooks/
    │   ├── useTypewriter.js       # hero rotating-role effect
    │   ├── useScrollSpy.js         # active nav-link highlighting
    │   └── useRevealOnScroll.js     # fade/slide-in on scroll
    └── components/
        ├── Navbar.jsx / .css          # sticky nav, mobile menu
        ├── Hero.jsx / .css              # headline, typewriter, CTA
        ├── About.jsx / .css               # summary, objective, stats
        ├── Skills.jsx / .css                # grouped skill cards, progress bars
        ├── Experience.jsx / .css              # timeline
        ├── Projects.jsx / .css                  # project cards + image galleries
        ├── Education.jsx / .css                   # education timeline
        ├── Certifications.jsx / .css                # cert cards
        ├── Achievements.jsx / .css                    # achievement cards
        ├── Contact.jsx / .css                           # details + frontend-only form
        ├── Footer.jsx / .css                              # socials, back-to-top
        ├── ScrollToTop.jsx / .css
        ├── Loader.jsx / .css                                # boot animation
        └── Icons.jsx                                          # shared inline SVG icons
```

## Notes on content decisions

- **Skill categories** were adapted from the generic Frontend/Backend/Testing
  template to match a Data Analyst's real stack (Programming & Analysis,
  Database, BI & Visualization, Tools & Platforms, Core Competencies), since
  those are the categories that actually appear in the resume.
- **Skill proficiency bars** use reasonable self-assessed levels (a standard
  portfolio convention) — the resume doesn't list numeric proficiency, so
  treat these as adjustable placeholders in `src/data/resumeData.js`.
- **Work experience / internship dates** are omitted rather than invented,
  since the resume doesn't list them. Add them in `resumeData.js` if you
  have them.
- **Counter X Management System** has no public GitHub link in the resume,
  so its card shows a disabled "Repo private" state instead of a broken link.
- **Project screenshots** for the IPL Cricket Analysis Dashboard were pulled
  from the presentation deck included in your uploaded project ZIP.
- **Contact form** is frontend-only (validates and shows a success state,
  but doesn't send anywhere) — wire it up to a service like Formspree,
  EmailJS, or your own backend endpoint when ready.

## Customizing

Almost everything — name, bio, skills, experience, projects, education,
certifications, achievements, and contact info — lives in one file:
`src/data/resumeData.js`. Edit that file and the whole site updates.

Color/typography tokens live at the top of `src/index.css` under `:root`.
