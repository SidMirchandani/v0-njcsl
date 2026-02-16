# NJCSL - New Jersey Computer Science League

## Overview

NJCSL is a website for the New Jersey Computer Science League, a 501(c)(3) non-profit organization that makes ACSL (American Computer Science League) participation accessible and free for elementary and middle school students across New Jersey. The site serves as an informational hub with pages for about, schedule, resources, and contact/registration. It is a static content website with no backend, database, or authentication — purely a frontend marketing/informational site.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **Next.js 14.2** with the App Router (`app/` directory structure) and React Server Components (RSC) enabled
- **TypeScript** for type safety throughout the project
- Pages are organized under `app/` with route-based folders: `about/`, `schedule/`, `resources/`, `contact/`
- The root layout (`app/layout.tsx`) wraps all pages with a shared `SiteHeader` and `SiteFooter`

### Styling
- **Tailwind CSS v4** with CSS-based configuration (no `tailwind.config.js` — uses `@import "tailwindcss"` in `globals.css`)
- **CSS custom properties** for theming (light/dark mode support via CSS variables defined in `globals.css`)
- The app is hardcoded to light mode (`className="light"` on the `<html>` element)
- **tw-animate-css** for animation utilities
- **Inter** font loaded via `next/font/google`

### Component Library
- **shadcn/ui** (new-york style) with components in `components/ui/`
- Uses **Radix UI** primitives extensively for accessible, unstyled components
- **class-variance-authority (CVA)** for component variant management
- **Lucide React** for icons
- Utility function `cn()` in `lib/utils.ts` combines `clsx` and `tailwind-merge`

### Data Architecture
- **No database** — all data is hardcoded directly in page components (team members, schedule dates, resource links, etc.)
- **No API routes** — this is a purely static informational site
- **No authentication** — no user accounts or login functionality
- External links point to Google Forms for registration and ACSL's website for practice materials

### Known Issues
- There is a hydration mismatch warning related to the `className` on the `<html>` element (server renders `"__variable_c70c06 light"` but client renders without `"light"`). This is documented in `attached_assets/` and should be addressed by ensuring the `light` class is consistently applied.

### Project Structure
```
app/                    # Next.js App Router pages
  layout.tsx            # Root layout with header/footer
  page.tsx              # Homepage
  globals.css           # Global styles and CSS variables
  about/page.tsx        # About page with team info
  schedule/page.tsx     # Competition schedule
  resources/page.tsx    # Study materials and links
  contact/page.tsx      # Contact and registration info
components/
  site-header.tsx       # Navigation header (client component)
  site-footer.tsx       # Footer with links
  ui/                   # shadcn/ui components (Badge, Card, etc.)
lib/
  utils.ts              # cn() utility function
```

## External Dependencies

### Core Framework
- **Next.js 14.2.16** — React framework with App Router
- **React 18** — UI library

### UI Libraries
- **shadcn/ui** — Pre-built component system (configured via `components.json`)
- **Radix UI** — Full suite of accessible primitives (accordion, dialog, dropdown, tabs, tooltip, etc.)
- **Lucide React 0.454** — Icon library
- **Embla Carousel** — Carousel component
- **cmdk** — Command menu component
- **react-day-picker** / **date-fns 4.1** — Date picker components

### External Services (Links Only, No API Integration)
- **Google Forms** — Used for student registration (external link)
- **ACSL (acsl.org)** — Official competition organization; practice PDFs hosted on their domain
- **HackerRank** — Platform where ACSL contests are administered
- **Hack Club** — Referenced as a partner/resource

### Build & Styling
- **Tailwind CSS v4** with `tw-animate-css`
- **PostCSS** with autoprefixer
- **Geist** font package (installed but Inter is used as primary font)