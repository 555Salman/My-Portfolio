<div align="center">

# Mumeen Mohamed Salman — Portfolio

**A modern, responsive personal portfolio built with Next.js 16, TypeScript, and Tailwind CSS.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-salman--portfolio.vercel.app-6366f1?style=for-the-badge&logo=vercel)](https://salman-portfolio.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)

</div>

---

## Overview

Personal portfolio website showcasing my skills, projects, work experience, and contact information. Built with performance, accessibility, and SEO in mind — featuring smooth animations, dark mode, and a fully functional contact form.

---

## Features

- **Animated Hero** — Rotating tagline, profile photo with skeleton loader, resume download
- **About** — Bio with animated counters (projects, certifications, experience)
- **Skills** — Icon grid for languages, frameworks, tools, and databases
- **Projects** — Filterable cards with tech stack tags, featured badges, and GitHub/live links
- **Experience & Education** — Timeline with research, certifications, and extracurricular
- **Contact Form** — Powered by Web3Forms with toast notifications
- **Dark Mode** — System preference detection + localStorage persistence
- **Scroll Progress Bar** — Live reading progress indicator in the navbar
- **Page Loader** — Branded loading screen on initial visit
- **SEO Ready** — OpenGraph, Twitter card, sitemap, robots.txt, canonical URL
- **Analytics** — Vercel Analytics for visitor insights
- **Fully Responsive** — Mobile-first design across all screen sizes

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | [TypeScript](https://typescriptlang.org) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Animations | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) |
| Contact Form | [Web3Forms](https://web3forms.com) |
| Analytics | [Vercel Analytics](https://vercel.com/analytics) |
| Deployment | [Vercel](https://vercel.com) |

---

## Project Structure

```
portfolio/
├── public/
│   ├── profile.jpeg        # Profile photo
│   ├── resume.pdf          # Downloadable resume
│   ├── robots.txt          # SEO robots file
│   └── projects/           # Project screenshots
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout, metadata, analytics
│   │   ├── page.tsx        # Main page (all sections)
│   │   ├── globals.css     # Theme variables, scrollbar, animations
│   │   ├── sitemap.ts      # Auto-generated sitemap
│   │   └── not-found.tsx   # 404 page
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Contact.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── PageLoader.tsx
│   │   ├── BackToTop.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Toast.tsx
│   ├── data/
│   │   └── portfolio.ts    # All content — edit this to update the site
│   └── hooks/
│       └── useTheme.ts     # Dark mode hook
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/555Salman/My-Portfolio.git
cd My-Portfolio/portfolio

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file inside the `portfolio/` directory:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

Get your free access key at [web3forms.com](https://web3forms.com).

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Customization

All site content is centralized in a single file:

**[`portfolio/src/data/portfolio.ts`](portfolio/src/data/portfolio.ts)**

Update the following exports to personalize the site:

| Export | Description |
|--------|-------------|
| `personalInfo` | Name, bio, email, location, social links, resume URL |
| `aboutMe` | About paragraphs and fun fact |
| `skills` | Languages, frameworks, tools, databases |
| `projects` | Project list with descriptions, tech stack, and links |
| `experience` | Work experience entries |
| `education` | Education entries |
| `certifications` | Certification list |
| `research` | Current research project |
| `extracurricular` | Activities and memberships |

---

## Deployment

This project is deployed on **Vercel**. To deploy your own instance:

1. Fork this repository
2. Import it into [Vercel](https://vercel.com)
3. Set the **Root Directory** to `portfolio`
4. Add the environment variable `NEXT_PUBLIC_WEB3FORMS_KEY`
5. Deploy

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Built with Next.js & Tailwind CSS by **[Mumeen Mohamed Salman](https://www.linkedin.com/in/mohamed-salman-82a43b263/)**

</div>
