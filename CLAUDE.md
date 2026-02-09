# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Routes Worldwide brings international infrastructure innovations to India through strategic tie-ups and partnerships. Based in Mumbai, the company specializes in forging relationships with global technology leaders and implementing cutting-edge projects across India, such as the country's first Solar Powered Smart Bench and the Musical Road (featuring Hungarian technology) on Mumbai Coastal Road.

## Commands

```bash
# Development
npm run dev          # Start Vite dev server with HMR at http://localhost:5173

# Production
npm run build        # TypeScript compilation + Vite build to /dist
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint on all files
```

## Tech Stack & Architecture

**Core Framework:**
- React 19.2.0 with TypeScript
- Vite 7.3.1 as build tool and dev server
- React Router DOM 7.13.0 for page routing

**Styling & UI:**
- Tailwind CSS with custom color palette and theme
- Framer Motion for scroll-triggered animations
- shadcn/ui base components (button, card, dialog)

**Key Configuration:**
- Path alias: `@` maps to `./src` (configured in vite.config.ts)
- React Router wraps app in `main.tsx` with `<BrowserRouter>`
- Routes defined in `App.tsx` using `<Routes>` and `<Route>`

## Project Structure

```
src/
├── components/
│   ├── sections/          # Main page sections
│   │   ├── Hero.tsx       # Landing hero with CTA
│   │   ├── About.tsx      # Core principles & mission
│   │   ├── Projects.tsx   # Featured projects showcase
│   │   └── Contact.tsx    # Contact info + footer with legal links
│   ├── ui/                # Base UI components from shadcn/ui
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── dialog.tsx
│   ├── Navigation.tsx     # Sticky nav with smooth scroll
│   └── ProjectCard.tsx    # Reusable project card with dialog
├── pages/                 # Full-page route components
│   ├── PrivacyPolicy.tsx  # Legal page with Indian law compliance
│   └── TermsOfService.tsx # Legal page with Indian law compliance
├── lib/
│   └── utils.ts           # Utility functions (cn for className merging)
├── App.tsx                # Route configuration
├── main.tsx               # App entry point with BrowserRouter
└── index.css              # Global styles + Tailwind imports
```

## Design System

**Color Palette** (defined in tailwind.config.js):
- **Slate** (50-950): Neutral grays for text and backgrounds
- **Rust** (400-700): Primary accent color (#b44d2e is the main brand color)
- **Terra** (50-900): Secondary earth tones for gradients
- **Cream** (50-200): Off-white backgrounds (#fdfcfb main background)

**Typography:**
- **Outfit**: Display font for headings (font-display class)
- **Inter**: Body text and UI elements (default sans)
- Both loaded from Google Fonts in index.css

**Theme:** Professional light theme with "Industrial Cartography" aesthetic - clean, modern, suitable for infrastructure consulting.

## Routing Architecture

The app uses React Router with a hybrid approach:
- **Home route (`/`)**: Single-page app with all main sections (Hero, About, Projects, Contact) rendered in sequence. Navigation uses smooth scroll to section IDs.
- **Legal routes**: Separate full-page components:
  - `/privacy-policy` → PrivacyPolicy.tsx
  - `/terms-of-service` → TermsOfService.tsx

Both legal pages include:
- Back-to-home navigation using React Router `<Link>`
- Full compliance with Indian laws (IT Act 2000, Companies Act 2013, etc.)
- Styled consistently with main site design system

## Component Patterns

**Animation Pattern:**
```tsx
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ref = useRef(null)
const isInView = useInView(ref, { once: true, margin: '-100px' })

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 20 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6 }}
>
```

**Section Structure:**
All main sections follow this pattern:
- Use `useInView` hook for scroll-triggered animations
- Consistent spacing: `pt-16 md:pt-24 pb-12 md:pb-16` (except Contact which has `pb-0`)
- Section IDs for smooth scroll navigation
- Responsive containers: `container mx-auto px-4 sm:px-6 lg:px-8` with `max-w-7xl mx-auto`

**Project Cards:**
- Use `ProjectCard` component with Dialog for detailed views
- Each project has: title, subtitle, description, features array, icon, gradient, and highlights array
- Highlights are qualitative project facts (NOT quantitative stats like investment/timeline)

## Legal Compliance Requirements

When working with legal pages or company information:
- Company is Mumbai-based, governed by Indian laws
- Legal compliance must reference: IT Act 2000, IT Rules 2011, Companies Act 2013, Arbitration Act 1996, GST laws
- Jurisdiction: Mumbai, Maharashtra courts
- All legal content must be professionally written, not placeholder text
- Contact emails: info@routesworldwide.com (general), legal@routesworldwide.com (legal), privacy@routesworldwide.com (privacy)
- Phone: +91 (0) 123-456-7890

## Responsive Design

Breakpoints follow Tailwind defaults:
- Default (mobile): < 640px
- `sm:` 640px+
- `md:` 768px+
- `lg:` 1024px+
- `xl:` 1280px+

All components must be fully responsive across phone, tablet, and desktop.

## Important Notes

- Never add fake or inflated statistics (user specifically rejected this)
- Use qualitative "highlights" for projects, not quantitative stats
- Maintain professional, clean aesthetic - avoid "rainbow" or overly colorful designs
- All navigation uses smooth scrolling (`behavior: 'smooth'`)
- Legal pages must be React components with routing, NOT standalone HTML files
- Always use `<Link>` from react-router-dom for internal navigation, not `<a href>`
- **Never include "Co-Authored-By" or any AI attribution in commits, code comments, or documentation**
