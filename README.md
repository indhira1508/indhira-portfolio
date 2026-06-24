# Indhira A — Backend Developer Portfolio

A premium, dark-themed personal portfolio built with Next.js 15, TypeScript,
Tailwind CSS, and Framer Motion. Designed around a "backend-developer" visual
language — section labels are styled as API endpoints, the hero features a
mock terminal session, and status colors echo HTTP status codes.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

## Customizing Content

Almost all text content lives in one place:

```
src/lib/data.ts
```

Edit this file to update your name, bio, skills, experience, projects,
education, achievements, and contact details — the whole site will update
automatically.

## Adding Your Resume

Replace `public/resume.txt` with your actual file named `resume.pdf`
(same `/public` folder). The "Download Resume" button in the Hero
section already points to `/resume.pdf`.

## Adding a Profile Photo

The Hero section currently shows an "IA" initials placeholder
(`src/components/Hero.tsx`, the small floating card). Replace it with a
Next.js `<Image />` component pointing at a photo placed in `/public`.

## Wiring Up the Contact Form

The contact form (`src/components/Contact.tsx`) currently just shows a
success message on submit. To make it functional, connect it to a service
like Formspree, Resend, or a custom API route — replace the `handleSubmit`
function with a `fetch()` call to your chosen provider.

## Building for Production

```bash
npm run build
npm run start
```

## Deploying

This project is ready to deploy on [Vercel](https://vercel.com) — just
push to a GitHub repo and import it, or run `vercel` from the project root.

## Project Structure

```
src/
  app/
    layout.tsx       # Root layout, fonts, SEO metadata
    page.tsx          # Assembles all sections
    globals.css       # Global styles, glass utility, animations
  components/
    Navbar.tsx
    Hero.tsx
    About.tsx
    Skills.tsx
    Experience.tsx
    Projects.tsx
    Education.tsx
    Achievements.tsx
    Contact.tsx
    Footer.tsx
    Loader.tsx
    ui/
      SectionLabel.tsx
      GlassCard.tsx
  lib/
    data.ts            # All editable content
```
