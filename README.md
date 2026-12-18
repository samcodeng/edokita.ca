# EDokita

EDokita is a responsive healthcare website introducing its care services and helping visitors find information, read patient stories, and book an appointment.

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Motion and GSAP for animation

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The homepage is composed in `app/page.tsx`.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

Run `npm run build` before `npm run start`.

## Project structure

- `app/` — App Router page, layout, and global styles
- `components/layout/` — Shared site header and footer
- `components/pages/` — Homepage sections, including services, testimonials, and health insights
- `components/ui/` — Reusable interface components
- `public/` — Static images, fonts, and video
