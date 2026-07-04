# Rajitha Hospital — Landing Page

A Vite + React landing page for Rajitha Hospital, Gachibowli, Hyderabad.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # to preview the production build locally
```

The production build is output to `dist/`, which you can deploy to any
static host (Vercel, Netlify, GitHub Pages, S3, etc.).

## Project structure

```
src/
  components/
    Header.jsx
    Hero.jsx
    LiveClock.jsx     — the live 24-hour clock in the hero
    TrustBar.jsx
    Departments.jsx   — specialty directory board
    WhyUs.jsx
    Visit.jsx         — address, hours, embedded map
    Testimonial.jsx
    CtaBand.jsx
    Footer.jsx
  data.js             — hospital name, address, phone, departments, etc.
  App.jsx
  main.jsx
  styles.css
```

## Editing content

Almost all hospital-specific facts (name, phone, address, department list,
"why us" copy) live in `src/data.js`, so you can update them in one place
without touching the components.

## Note

Contact details, bed count, and department list were compiled from public
listings (Google, Bajaj Finserv Health, Skedoc) rather than the hospital's
own materials — confirm these with the hospital before publishing live.
