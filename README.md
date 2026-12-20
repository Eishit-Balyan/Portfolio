# Eishit Balyan — Portfolio

Interactive workstation-style portfolio with a VitePress documentation site.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run dev:docs  # VitePress docs preview
npm run build     # Builds portfolio and documentation into /dist
```

## Documentation

The notebook-themed VitePress site lives in `docs/` and is deployed at `/docs/` on the same domain as the portfolio. The floating **Read My Writeups & Docs** launcher links directly to `/docs/`.

Write articles as Markdown under `docs/`. Navigation, the left sidebar and the right-side article outline are configured in `docs/.vitepress/config.ts`.

## Content and assets

Portfolio content lives in `src/data/*.ts`; window content lives in `src/windows/*.tsx`. Technology logos are stored in `public/icons/technologies/`.

## Deployment

Import this repository into Vercel and use `npm run build` with output directory `dist`. The build emits both the React portfolio and VitePress documentation into the same output directory.
