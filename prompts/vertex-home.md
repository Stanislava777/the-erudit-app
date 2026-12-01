# Implement the Vertex homepage

## Goal and scope
Replace the placeholder at `/` with the supplied `design/vertex-home.png` homepage. Match its desktop layout, copy, course cards, header, orange CTA, search field, and decorative footer. Stack cards and adapt navigation at narrow widths. Leave `/design-system` and the other product pages unchanged.

## Skills and files inspected
- Used `frontend-design` and `ui-ux-pro-max` for implementation and accessibility; the screenshot takes precedence over generic recommendations.
- Read the installed Next.js App Router guides for pages, CSS, and server/client boundaries.
- Inspected `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `components/ui/`, `components/cards/`, `public/`, and `tsconfig.json`. There are no catalog, My Learning, or search routes or data services to wire yet.

## Implementation decisions and likely files
- `app/page.tsx` and `app/home.module.css`: render the page and scope screenshot-specific visual styles. Reuse shared typography, tokens, `Navbar`, `SearchInput`, and `Card` with opt-in presentation hooks where necessary.
- `components/home/`: local typed course fixtures, course metadata and icons, and a small client boundary for searching the three sample courses. Search on form submission; Cmd/Ctrl+K focuses the field, and clearing restores all cards. The hero CTA and catalog link go to or reset the course list.
- Keep My Learning, notifications, and profile presentational with clear unavailable/preview feedback rather than links to missing routes. Course cards are previews until detail routes exist.
- `public/`: use local assets for the portrait and course marks. An isolated image crop from the supplied design is acceptable for the portrait; recreate decorative artwork in CSS/SVG rather than embedding the full mockup.
- Set homepage metadata for Vertex learning. Preserve `app/page 2.tsx`; if it and duplicate generated declarations block checks, narrowly exclude the known non-app copy and duplicate generated files from the TypeScript project. Do not edit or delete the preserved copies.
- Scope the existing Turbopack Tailwind loader to `app/globals.css` so it does not rewrite the homepage CSS module as a global stylesheet.

## Security
Use typed local fixtures and render input as text only. No raw HTML, external writes, authentication, CMS, analytics, or LLM integration in this UI-only change.

## Acceptance and checks
- Desktop at the reference's 1024px width follows the screenshot. The page scales to 1440px and has no horizontal overflow at 390px.
- Keyboard search, form submission, course resets, and preview controls work without routing to nonexistent pages.
- Run `npx tsc --noEmit`, `npm run lint`, `npm run build`, and verify with the dev server and desktop/mobile headless Chrome screenshots.

## Manual test
1. Open `/` at 1024px and compare the header, hero, search field, three cards, and decorative footer with the PNG.
2. Click **Explore Courses**, then press Cmd/Ctrl+K, type `docker`, and press Enter. Verify only Docker remains. Submit a nonsense query and verify the empty state. Use **View all courses** to restore the three cards.
3. Use Tab to reach My Learning, notifications, and profile. Verify each provides preview feedback without navigating away.
4. Repeat at 390px. Verify navigation, search, and the stacked cards fit the viewport. Open `/design-system` to confirm it still renders separately.
