# CodeNest Business Website

Static React + TypeScript + Tailwind website for **CodeNest** (*Ideas into Applications*), pre-configured for effortless deployment on **Netlify** or **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

This generates a clean static site in `dist/` with relative asset paths (`base: './'`).

## Deploy to Netlify

1. Push this repository to GitHub (or drag-and-drop the `dist/` folder in Netlify Drop).
2. Connect the repo in Netlify — `netlify.toml` is already configured with `npm run build` and publish directory `dist`.
3. The inquiry form includes `data-netlify="true"` so Netlify Forms captures submissions automatically alongside the direct WhatsApp dispatch to `+91 90022 11562`.

## Deploy to GitHub Pages

1. Run `npm run build`.
2. Publish the `dist/` folder via GitHub Pages (`gh-pages` branch or GitHub Actions). Relative asset paths (`base: './'`) work on both custom domains and `username.github.io/repo-name/` subpaths.
