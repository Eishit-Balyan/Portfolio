# Eishit Balyan — Portfolio

A desktop workstation-style portfolio with movable content windows, plus a separate mobile dossier layout. The same repository contains a VitePress site for technical write-ups and a separate day-to-day journal.

## Run locally

```bash
npm install
npm run dev       # Portfolio at http://localhost:5173
npm run dev:docs  # VitePress docs at http://localhost:5173/docs/
npm run build     # Type-check, build the portfolio and build the docs
npm run lint      # Oxlint
```

## Write-ups and daily log

The VitePress site lives in `docs/` and is deployed at `/docs/`.

- **Field Notes** is the main library for finished technical write-ups, project documentation, architecture notes and lab reports.
- **Daily Log** is a separate journal at `/docs/daily/`. It is intentionally not mixed into the main write-up index.

The site is static. There is no database or browser-side publishing form. To publish a daily entry:

1. Create a Markdown file in `docs/daily/` named with the date, for example `2026-12-21.md`.
2. Start from `templates/daily-entry.md`.
3. Replace the prompts with the day's notes. Keep it informal; it does not need to read like a finished article.
4. Add a link to the new file under **Entries** in `docs/daily/index.md`, newest first.
5. Commit and push the changes. Vercel will deploy the updated journal with the rest of the site.

The **Add a daily entry** link on the Daily Log page opens GitHub's new-file editor for `docs/daily/`. It requires you to be signed in to GitHub and to commit the new Markdown file.

## Add assets

- `public/portrait.jpg` — portrait used in the profile and portrait window.
- `public/projects/*.png` — project images, when available.
- `public/icons/technologies/` — technology logos used by the Skills window.

## Edit portfolio content

Most portfolio content is held in `src/data/`:

- `layout.ts` — desktop windows, their order, row and relative width.
- `projects.ts`, `certifications.ts`, `experience.ts` — project, credential and experience records.
- `technologies.ts` — technology names, descriptions and links to verified work.
- `technologyIcons.ts` — maps technology IDs to local logo assets.
- `contact.ts` — profile and contact information.

Each workstation window has its own component in `src/windows/`. The shell and minimize/maximize/close controls live in `src/components/Window.tsx` and `src/components/WindowControls.tsx`.

## Desktop window behaviour

- `src/store/windowStore.ts` — Zustand state for open, minimized, maximized and closed windows.
- `src/components/WindowManager.tsx` — lays out windows from `src/data/layout.ts`.
- `src/components/MinimizedDock.tsx` — restores minimized windows.
- `src/components/TopBar.tsx` — navigation, theme, reset, write-up and contact controls.

## Documentation theme

VitePress configuration and theme files live in `docs/.vitepress/`. Main articles are Markdown files under `docs/architecture/`, `docs/projects/` and `docs/labs/`. The Daily Log is kept in its own `docs/daily/` section.

## Deploy

Push to GitHub and let the connected Vercel project deploy the repository. The portfolio is served at the domain root and VitePress is served from `/docs/`.
