# Farvez portfolio

A responsive portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. The design uses a black and neon-green theme, sparse background sparks, and a six-gig services grid.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. For a production build, run `pnpm build` and `pnpm start`.

## Structure

- `src/app`: route, metadata, and site styles
- `src/components`: the header, hero, each content section, and footer
- `src/data/content.ts`: editable gigs, client work, live apps, tech, and reviews
- `public/assets`: site images and icons

The source ZIPs, design previews, and local helper scripts are kept out of version control. Edit `src/data/content.ts` to update gig links and portfolio content.
