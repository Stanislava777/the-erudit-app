# Replace the homepage demo with the Vertex component library

## Goal and scope
Undo the prior showcase changes at `/` and implement a reusable Tailwind v4 design system with its own 14-section route at `/design-system`. Preserve unrelated work and keep the requested Playfair Display, Inter, and Vertex branding.

## References and inspection
- Read `design-system`, `frontend-design`, and `ui-ux-pro-max` and the installed Next.js App Router guides for routes, CSS, fonts, and client/server components during the preceding implementation.
- Inspected the user's screenshot of the implementation checklist, repository status, the previous implementation in `app/`, and the available design assets.
- The screenshot describes `design/vertex-designsystem.png`, but that file is not present. Use `design/vertex-website-framework.png` and `design/style.css` for the available visual vocabulary and tokens unless the dedicated reference is supplied. Do not claim pixel parity with an unavailable reference.

## Implementation
- Restore `app/page.tsx` to its pre-showcase role, removing any dependency on the Vertex showcase or removed Geist settings. Remove or replace prior showcase-only code rather than leaving two implementations.
- Rebuild `app/globals.css` around Tailwind v4 `@theme`: brand and neutral scales, radius tokens from 4–24px plus full, four shadows, and eight named typography utilities. Keep CSS independent of `design/` files.
- Keep Playfair Display and Inter in `app/layout.tsx`; remove starter font and dark-mode dependencies.
- Add `components/ui/` exports for Button, Badge, StatusIndicator, ProgressBar, SearchInput, Select, Card, Navbar, Breadcrumbs, and Pagination, and four reusable cards in `components/cards/`: course, video, lesson, and resource. Use the Vertex SVG logo.
- Add `lucide-react`, `clsx`, and `tailwind-merge` to `package.json` and the lockfile, and add `cn()` in `lib/utils.ts`.
- Build `app/design-system/page.tsx` with numbered sections 01–14 showcasing the tokens, states, and components. Demo data and controls stay local. Keep the existing narrowly scoped TypeScript exclusion if still necessary to build without the standalone Sanity sample dependencies.

## Security and accessibility
Use typed props and React-rendered content, no raw HTML, backend calls, or secrets. Ensure accessible control names, focus indicators, real disabled states, and no document-level mobile overflow.

## Acceptance and checks
- `/` no longer renders the old showcase; `/design-system` presents all 14 numbered sections.
- Buttons demonstrate all four variants with default, hover, and disabled states. Search, select, and pagination examples support keyboard interaction.
- Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`. Use the existing dev server or start one if needed.
- Capture full-page headless Chrome screenshots at 1440px and 390px. Inspect both, verify page-level overflow and responsive component layouts, and compare with the available reference.

## Manual test
1. Open `/`, then `/design-system`; confirm only the second route shows sections 01–14.
2. Hover the four button variants and tab through the controls; verify focus, disabled controls, search, category selection, and pagination.
3. Resize to 390px; confirm cards stack, section headings remain readable, and wide examples scroll only within their own container.
