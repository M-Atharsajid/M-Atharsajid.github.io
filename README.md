# Muhammad Athar Sajid — Portfolio

A modern, animated personal portfolio built with **React + Vite**.

🔗 **Live site:** https://m-atharsajid.github.io/

## Local development

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build locally
```

## Editing your content

All text, projects, skills, links, and contact details live in one file:

```
src/data/profile.js
```

Edit that file and save — nothing else needs to change.

## Deployment (GitHub Pages, automatic)

This repo deploys itself via GitHub Actions on every push to `main`
(see `.github/workflows/deploy.yml`).

**First-time setup:**

1. Create a GitHub repo named **`M-Atharsajid.github.io`** (empty — no README).
2. Connect it and push:
   ```bash
   git remote add origin https://github.com/M-Atharsajid/M-Atharsajid.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source = "GitHub Actions"**.

That's it. Every future `git push` rebuilds and redeploys the live site
automatically. Watch progress under the repo's **Actions** tab.
