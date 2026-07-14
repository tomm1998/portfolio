# tommaso-ferrari — portfolio

Personal portfolio of Tommaso Ferrari, full-stack engineer in Berlin. Single-page React app built
with Vite, TypeScript and Tailwind CSS v4.

## Development

```bash
bun install
bun run dev      # local dev server
bun run build    # type-check + production build to dist/
bun run preview  # serve the production build locally
```

npm works too if you don't use Bun (`npm install`, `npm run dev`).

## Deploy

Zero-config on [Vercel](https://vercel.com): import the GitHub repo, framework preset **Vite**,
and deploy — build command `vite build`, output directory `dist` are detected automatically.
