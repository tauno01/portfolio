# Tatu Malinen — Portfolio

Personal portfolio site built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy — no environment variables required

Update the site URL in `src/lib/site.ts` after deploying.

## Customization

| File | Purpose |
|------|---------|
| `src/lib/site.ts` | Name, email, links, SEO URL |
| `src/lib/data.ts` | Projects, tech stack, experience |
| `public/` | Add project screenshots and resume PDF |
| `src/app/resume/page.tsx` | Resume content |

### Adding project screenshots

Replace screenshot placeholders by adding images to `public/projects/<slug>/` and updating the project pages to use `next/image`.

### Adding a resume PDF

Place your PDF at `public/tatu-malinen-resume.pdf` and update the download button in `src/components/resume-download-button.tsx` to link to it.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
