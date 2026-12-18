# Dr. Sayo Okunloye — Researcher Portfolio

A modern academic and industry researcher portfolio built with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (`framer-motion`)
- **Lucide React** (`lucide-react`)

## Project Structure

```text
public/
  images/
    portrait.png
    project-weightloss.png
    project-physicians.png
    project-bigscience.png
    project-nigeria.png
src/
  components/
    Navbar.jsx
    HeroSection.jsx
    ResearchProjectsSection.jsx
    PublicationsSection.jsx
    ResearchDesignsSection.jsx
    AboutCvSection.jsx
    ContactFooter.jsx
  data/
    researcherData.js
  App.jsx
  index.css
  main.jsx
index.html
vite.config.js
package.json
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Optional: Adding a Full CV PDF

Place your PDF at `public/cv.pdf` and link to `/cv.pdf` from `src/components/AboutCvSection.jsx` if you want a direct file download in addition to the built-in **Print / Save CV as PDF** view.
