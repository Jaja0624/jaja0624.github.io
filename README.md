# Portfolio

`npm install`, then `npm run dev`. The page updates as you save.

## Editing

- Companies, projects, skills and links: `src/content.ts`
- University line and page layout: `src/main.tsx`
- Resume: replace `public/Jackson-Situ-Resume.pdf`, keeping the file name

In `content.ts`, text with a plain apostrophe needs double quotes around it (or use a curly ’).

## Publishing

Deploys on push to `source`. In repo Settings > Pages, set the source to GitHub Actions.
