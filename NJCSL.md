# NJCSL — New Jersey Computer Science League

**North-star doc.** Single source of truth for what this project is and how it's built. Code wins over this doc on any conflict — fix the doc when they disagree.

**AS-BUILT:** v4.2 (commit `df6ead6`) + pending working-tree changes (Support page, HCB donate embed, copy pivot) — 2026-08-16.

## What it is

The public website for the New Jersey Computer Science League, a 501(c)(3) non-profit that makes ACSL (American Computer Science League) participation accessible and free for elementary, middle, and high school students across New Jersey. A purely static informational/marketing site — no backend, database, API routes, or authentication.

NJCSL offers **four ACSL divisions**: Elementary, Classroom, Junior, and Intermediate. (The Senior Division was dropped in August 2026 — the league no longer fields it, and all copy sitewide reflects four divisions.)

Live at [njcsl.org](https://njcsl.org), deployed on Vercel from this repo (`SidMirchandani/v0-njcsl`). The repo also auto-syncs with a [v0.dev project](https://v0.dev/chat/projects/nfq3O46gCkI) — changes deployed from v0 push here automatically.

## Architecture

- **Next.js 14.2.16** (App Router, RSC) + **TypeScript** + **React 18**. All routes are statically prerendered.
- **Tailwind CSS v4** (CSS-based config — no `tailwind.config.js`; tokens live in `app/globals.css`), Inter via `next/font/google`, hardcoded light mode (`className="light"` on `<html>`).
- **shadcn/ui** (new-york) + Radix primitives in `components/ui/`, Lucide icons, `cn()` in `lib/utils.ts`.
- **No data layer** — all content (team, schedule, resources, stats) is hardcoded in page components. External links only: Google Forms (registration), acsl.org (study materials), HackerRank (contest platform), Hack Club (partner/fiscal sponsor).
- **One third-party embed:** the HCB (Hack Club Bank) donation form, iframed on `/support` and the homepage. `DONATE_URL` is exported from `components/donate-embed.tsx` — import it rather than re-typing the URL. The public ledger lives at `hcb.hackclub.com/njcsl`.

### Structure

```
app/
  layout.tsx            # Root layout: header/footer, ambient blobs, InteractiveEffects
  page.tsx              # Homepage (stats, divisions, WhyChooseScroller, donate, partners)
  globals.css           # Tokens, glass system, patterns, animations
  about/page.tsx        # Mission, "Last Year" results, team, support CTA
  schedule/page.tsx     # Competition schedule
  resources/page.tsx    # Study materials + sample contests per division
  contact/page.tsx      # Contact and registration info
  support/page.tsx      # Donate: impact, embedded HCB form, public ledger, other ways to help
components/
  donate-embed.tsx      # HCB donation iframe in a framed panel + DONATE_URL export
  site-header.tsx       # Fixed glass pill nav (client). Mobile menu is a SIBLING of
                        # <header>, not a child — a parent backdrop-filter would
                        # create a backdrop root and break the menu's own blur.
  site-footer.tsx
  interactive-effects.tsx  # Global mousemove layer: cursor glow, .spotlight sheen, [data-tilt]
  dot-field.tsx            # Canvas dotted grid, dots react to cursor proximity
  floating-bits.tsx        # Decorative bobbing code glyphs (fixed slots — SSR-safe, no randomness)
  why-choose-scroller.tsx  # Scroll-pinned section; card + band color swap by scroll progress
  ui/                      # shadcn components (Card ships glass + spotlight + data-tilt by default)
lib/utils.ts
```

### Visual system (v4.1, Aug 2026)

The design language is **emerald glassmorphism with motion**:

- Ambient animated color blobs sit behind everything (`layout.tsx`, `-z-10`).
- `.glass` / `.glass-dark` are the two card materials (light mint vs. deep emerald bands); `.glass-dark` is declared after `.glass` in `globals.css` so it wins when both classes are present (e.g. on `<Card>`).
- `.spotlight` / `.spotlight-dark` add a cursor-following sheen; `[data-tilt]` adds 3D tilt. Both are driven globally by `InteractiveEffects` (one `mousemove` listener), not per-component.
- Every section band gets a background pattern (`pattern-*-light/dark`) — never plain.
- One accent family (emerald); dark bands use `#059669 → #047857 → #065f46 → #0b0f0e`.

## Versioning & shipping

House scheme: commit labels `NJCSL v<MAJOR>.<MINOR>: <Type>: <Text>`; minor bumps for Fix/Update, major for Release. `package.json` `"version"` (0.1.0) is not published anywhere and stays frozen — do not bump it on Fix/Update. Ship via feature branch + PR (`/prod-push`).

## Known issues

- Hydration mismatch warning on `<html>` `className` (server renders `"__variable_… light"`, client without `"light"`). Documented in `attached_assets/`; unresolved.
- `caniuse-lite` is outdated (build warning) — `npx update-browserslist-db@latest` when convenient.

## Changelog (locked decisions)

- **2026-08-16 — pending (Support):** Added `/support` and a homepage donate band, both embedding the HCB donation form. Chose an iframe over a link-out because the donation should start without leaving the site; the embed always offers an "open in new tab" escape and a fallback link, since third-party-cookie blocking can break in-frame flows. **Scrolling lives in our own wrapper, not the iframe** (iOS Safari mishandles touch-scroll on a fixed-height cross-origin frame), so the frame is sized taller than the form needs and the wrapper clips. Frame height is measured from our own width because HCB sends no resize message. Homepage copy pivoted from "free for students" to "funded by donors" — the league is still free to enter, but the ask now has to land too.
- **2026-08-16 — v4.1 + v4.2:** Adopted the glass/motion visual system (why: the flat v4 design read as static; motion + glass gives depth while keeping the emerald palette). Dropped the Senior Division sitewide, 5 → 4 divisions (why: league no longer fields it). Added About "Last Year in Numbers" (2 teams, 6 finalists, 1 gold medalist). Mobile menu moved outside `<header>` to fix backdrop-blur nesting. `.claude/` gitignored.
- **Earlier (v4):** Solid colors, strong borders, no shadows; multi-page layout established under v0.dev sync.
