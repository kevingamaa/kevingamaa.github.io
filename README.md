# V. Kevin Ferreira — portfolio (EN / PT)

Static Next.js site, adapted from the MIT-licensed *Marginalia Portfolio Template* (Kedhareswer Naidu).

- `/` Português (default) · `/en/` English
- Content: `content/en.ts`, `content/pt.ts` (shared facts, links, images in `content/shared.ts`)
- Component: `components/Portfolio.tsx`
- Photos: `public/img/` · CVs: `public/cv/`

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to ./out (deploy to Vercel, Netlify, Railway, GitHub Pages…)
```

Live at https://kevingamaa.github.io — every push to `main` rebuilds and deploys via GitHub Actions (`.github/workflows/deploy.yml`).

## License

Template code: MIT, © Kedhareswer Naidu. Content, photos and CVs: © V. Kevin Ferreira, all rights reserved.
