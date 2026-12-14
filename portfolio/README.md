# Poojari Himasri – Portfolio

React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide.

## Run
```
npm install
npm run dev        # development
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build
```

## Before deploying
1. **Resume:** place your resume at `public/resume.pdf` (the Download Resume button points to `/resume.pdf`).
2. **Contact form:** create a form at https://formspree.io, copy `.env.example` to `.env`, and set `VITE_FORMSPREE_ENDPOINT`. On Vercel/Netlify add the same variable in project settings. Until set, the form shows an honest "not configured" message.
3. **Project links:** set `repo` and `demo` in `src/data.ts` once the repositories / live demos exist. GitHub buttons fall back to your profile; Live Demo shows "coming soon" while empty.
4. **Photo / screenshots:** replace the placeholders in `src/App.tsx`.

## Deploy
- **Vercel:** import the GitHub repo; framework Vite is auto-detected (`vercel.json` included).
- **Netlify:** import the repo; `netlify.toml` sets build `npm run build`, publish `dist`.
