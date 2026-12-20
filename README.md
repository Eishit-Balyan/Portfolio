# Eishit Balyan — Portfolio

Terminal/OS-style portfolio. Content sections are rendered as window
"popups" in a tiling layout — closing one lets its row-siblings expand,
minimizing docks it to the bottom strip with a hover preview, maximizing
overlays it fullscreen with larger type.

## Run it

```
npm install
npm run dev       # http://localhost:5173
npm run dev:docs  # VitePress docs preview
npm run build     # portfolio + docs, outputs to /dist
```

## Documentation\n\nThe notebook-themed VitePress site lives in `docs/` and is deployed at `/docs/` on the same domain as the portfolio. The floating **Read My Writeups & Docs** launcher links directly to `/docs/`. Write articles as Markdown under `docs/`; navigation, the left sidebar and the right-side article outline are configured in `docs/.vitepress/config.ts`.\n\n## Drop in your own assets

- `public/fonts/Quera-Regular.woff2` (+ `.otf` fallback) — your Quera font
  file. Not on any CDN (personal-use license), so it has to be self-hosted.
  Referenced already in `src/styles/globals.css` via `@font-face`.
- `public/portrait.jpg` — your photo for the portrait window.
- `public/projects/*.png` — project screenshots, referenced from
  `src/data/projects.ts`.

## Editing content

All copy/data lives in `src/data/*.ts`, separate from layout/components:

- `layout.ts` — which windows exist, which row they sit in, and their
  relative width (`weight`). Reorder or resize sections here.
- `projects.ts`, `certifications.ts`, `experience.ts` — the actual content.
- `technologies.ts` — the 20 technologies in the Skills showcase: category,
  description, which row they scroll in, and `usedIn` links to your projects
  and labs. Only link work that is true; an empty list shows "No linked work
  yet." There are no proficiency ratings by design.
- `technologyIcons.ts` — maps each technology id to its logo in
  `public/icons/technologies/` (sources and licences in the README there).
  Set `plate: true` for a logo whose brand colour is too dark for the
  charcoal background.

Each window's visual content is in `src/windows/*.tsx` — one file per
section, no shared "God component."

## How the window mechanics work

- `src/store/windowStore.ts` — a Zustand store: one status
  (`open` / `minimized` / `maximized` / `closed`) per window id.
- `src/components/WindowManager.tsx` — renders rows from `layout.ts` as
  flexbox rows. Each window gets `flex-grow: weight`. When a window's
  status leaves `open`/`maximized`, it's removed from the row and its
  siblings automatically grow to fill the space — this is just flexbox,
  no manual grid math.
- `src/components/Window.tsx` — the shell (titlebar + controls + content
  slot). Handles the maximize overlay (`position: fixed` + backdrop).
- `src/components/MinimizedDock.tsx` — sticky bottom strip; hovering a
  minimized window's chip shows a slideshow from `previewImages` in
  `layout.ts` (add PNG paths there per window once you've designed them).

## Adding a new window/section

1. Add an entry to `WINDOWS` in `src/data/layout.ts` (id, title, row, weight).
2. Create `src/windows/YourWindow.tsx`.
3. Register it in the `CONTENT` map in `src/components/WindowManager.tsx`.

## Deploying to your .xyz domain

Push to GitHub, import the repo into Vercel or Cloudflare Pages (both
auto-detect Vite), then add your domain in the project's Domains settings
and point your registrar's DNS at the records they give you.
