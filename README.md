# Manifest

A calm, responsive manifestation companion built with React, Vite, and Recharts.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## GitHub Pages

The site is configured for the project URL `https://iamkamlesh18.github.io/manifestation/`.
The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys on
every push to `main` (and can also be started manually). In the repository settings,
set **Pages → Build and deployment → Source** to **GitHub Actions**.

Navigation uses hash-based routes so direct navigation works on GitHub Pages without
requiring server-side rewrite rules.
