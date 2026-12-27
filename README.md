# Rommel Mabini Jr. — Software Engineer Portfolio

A personal portfolio built with Next.js, React, TypeScript, and CSS Modules. The site is styled like a lightly illustrated developer's notebook: warm lined-paper backgrounds, handwritten headings, muted green accents, taped-up artwork, and small sketch-like details.

The home page introduces my background, selected projects, work experience, skills, and contact links. The project notebook collects personal, academic, course, and learning projects, with individual case-study pages for project details.

## Run locally

- Node.js 20.9 or newer
- npm

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project content and images

- Update the name, role, introduction, and contact links in `src/content/site.ts`.
- Add or edit project entries in `src/content/projects/index.ts`. Set `featured` to control which published projects appear on the home page.
- Project detail pages are generated from published project data. Add a `caseStudy` when a project has enough substance for a longer write-up.
- Put image files in `public/images/` and reference them from project data, for example `/images/kasambahayko/cover.webp`.
- The hero portrait and closing illustration are `public/images/rommel-portrait.webp` and `public/images/end-of-notebook.webp`.
- Keep project descriptions accurate. This public portfolio excludes current-employer projects and internal company information; do not add internal details or images without explicit permission.

## Design and motion

The notebook look is implemented with CSS, CSS Modules, and lightweight SVG rather than a JavaScript animation library. Global colors, paper texture, font stacks, and reduced-motion behavior are in `src/app/globals.css`; Google Fonts are loaded and self-hosted with `next/font` in `src/app/layout.tsx`. Animations respect `prefers-reduced-motion`.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

The build produces a static site in `out/`.

## Deploy

The project uses Next.js static export (`output: "export"` in `next.config.ts`), so the generated `out/` directory can be hosted as a static site. For Vercel, import the repository and build with `npm run build`; the exported output is generated automatically.
