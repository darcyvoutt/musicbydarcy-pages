# musicbydarcy-pages

Farewell site for Music By Darcy, built with [Vite](https://vitejs.dev/) and deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production bundle in dist/
```

Images live in `assets/`.

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages on every push to `main`.
In the repo settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
