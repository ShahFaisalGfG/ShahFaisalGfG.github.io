# shahfaisalgfg.github.io

Source for my portfolio site, published at [shahfaisalgfg.github.io](https://shahfaisalgfg.github.io).

Built with Next.js (App Router), TypeScript, and Tailwind CSS. Statically exported and deployed to GitHub Pages through the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Before pushing, run `npm run lint` and `npm run build`; the build writes the static site to `out/`.

## Content

All copy lives in `lib/`: `profile.ts` holds the name, introduction, and links, and `content.ts` holds the client work, the open-source projects, experience, and skills. Update those files rather than editing the components directly. The profile has its own file because the header runs in the browser, so anything it imports ships in the page's JavaScript.

## Layout

The page is one scrolling page with anchored sections, each in its own component under `components/`:

| Section | Component |
| --- | --- |
| Sticky header with section links and a mobile menu | `Header.tsx` |
| Introduction and the open-source projects at a glance | `Hero.tsx` |
| Client work | `WorkProjects.tsx` |
| Open-source projects | `OpenSource.tsx` |
| Experience timeline | `Experience.tsx` |
| Skills | `Skills.tsx` |
| Contact and footer | `Contact.tsx` |

`Section.tsx` gives every section the same heading. Animations are plain CSS in `app/globals.css`: the introduction fades in on load and sections reveal as they scroll into view where the browser supports scroll-driven animations. Content is visible without JavaScript, and nothing moves when the visitor asks for reduced motion.

## Images

- `public/images/projects/` holds the open-source project art, rendered from screenshots of the apps.
- `public/images/icons/` holds the project icons.
- `public/images/` holds the client project screenshots.
- `app/opengraph-image.jpg` is the preview shown when the site is shared, with its alt text in `app/opengraph-image.alt.txt`; `app/icon.svg` is the favicon.
