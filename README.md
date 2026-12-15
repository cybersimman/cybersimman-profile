# CyberSimman Profile

A responsive, multi-page profile site built with React, Vite and React Router. The original image folder is preserved; site-ready copies are in `public/images/`.

## Run locally

Requires Node.js 18 or later.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`, or inspect it locally with `npm run preview`.

## Content and assets

- Update profile copy, navigation, full book descriptions and links, series and interview information in `src/data.js`.
- Page layouts are in `src/pages.jsx`; shared navigation and route handling are in `src/App.jsx`.
- Book descriptions show a short preview first; visitors can use “Read more” to reveal the complete supplied text.
- Replace or add site images in `public/images/`. The source images remain in `Images profile site/`.
- The website uses supplied book purchase links. Platform and video URLs that were not supplied remain clearly marked rather than guessed.

## Deployment notes

The project is configured for GitHub Pages at `https://cybersimman.github.io/cybersimman-profile/`. Pushes to `main` run the workflow in `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`. The build also creates a `404.html` fallback for the client-side routes. GitHub Pages must be set to use **GitHub Actions** as its deployment source.
