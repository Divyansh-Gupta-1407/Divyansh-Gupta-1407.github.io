# divyansh-gupta-1407.github.io

My portfolio. React, TypeScript and Vite, prerendered to static HTML and served by GitHub Pages.

```bash
npm install
npm run dev        # development server
npm test           # checks the ForgeFlow timeline against ForgeFlow's rules
npm run typecheck
npm run build      # writes dist/
npm run preview    # serves dist/
```

To change content, edit `src/data/`.

Every push to `main` is tested, built and deployed by `.github/workflows/deploy.yml`. In the repository's Pages settings, the source must be **GitHub Actions**.

Fonts: Instrument Sans and IBM Plex Mono, under the SIL Open Font License (see `public/fonts/`).
