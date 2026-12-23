# Jaseem T K: Portfolio

A one-page portfolio built with Vite, React, Tailwind CSS and Motion, using components from
[Kokonut UI](https://kokonutui.com) and [Watermelon UI](https://ui.watermelon.sh).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit the content

All text is in `src/content.ts`. Images go in `public/work/` (projects) and `public/logos/`.
The ERP, CRM and e-commerce cards use small drawn interfaces from
`src/components/site/work-art.tsx` until real screenshots are ready.

## Files

| Path | What it holds |
| --- | --- |
| `src/content.ts` | All editable text and project data |
| `src/components/site/` | The page sections |
| `src/components/kokonutui/` | Kokonut UI components (MIT), lightly adapted |
| `src/components/watermelon/` | Watermelon UI components (MIT), lightly adapted |
| `src/portrait.js` | The 3D helmet portrait in the contact section (Three.js) |

## Deploy

Vercel builds the `main` branch (framework preset: Vite).
