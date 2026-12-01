# Implement the Vertex design system

## Goal and scope
Replace the starter homepage with the Vertex framework and design-system showcase. Use `design/vertex-website-framework.png` for desktop visual acceptance and `design/index.html` plus `design/style.css` for exact markup, tokens, copy, and demo behavior. Treat the other page mockups as out of scope.

## Skills and code inspected
- Skills: `design-system`, `frontend-design`, `ui-ux-pro-max`. The provided design takes precedence over generic recommendations.
- Inspected the reference assets, including the demo script and CSS tokens, and the root Next.js scaffold: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `package.json`, and `next.config.ts`.
- Read the installed Next.js App Router guides for layouts/pages, CSS, and server/client components.

## Implementation
- `app/page.tsx`: compose the showcase at `/`, with navigation, breadcrumbs, hero/progress, course library, principles, design reference, and footer.
- `app/layout.tsx`: replace starter metadata and use the reference fonts, Playfair Display and Inter.
- `app/globals.css` and a shared Vertex stylesheet: adapt the provided palette, typography, spacing, radii, elevation, and responsive styles, keeping reusable tokens separate from component rules where helpful.
- `app/components/vertex/`: extract reusable presentation primitives and small client components for filtering, keyboard search, pagination, progress, copy, and toast feedback.
- Use the six reference cards as demo data. Pagination and progress are demonstrations, not persistent learner features. Do not add a backend, auth, CMS, analytics, or additional product pages. Leave original `design/` files untouched.
- Keep icon controls named, keyboard focus visible, status feedback announced, reduced motion respected, and mobile layouts free of horizontal overflow.

## Security
Use typed local fixtures and React-rendered text; do not inject the reference HTML or inline script. Use the clipboard API only on explicit swatch activation, and report success only after copying. No secrets, remote writes, or user data.

## Acceptance and checks
- Desktop matches the supplied PNG in section order, layout, fonts, palette, and component states. Mobile preserves all sections with stacked layouts.
- Run `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `npm run dev` from the root Next.js workspace. No Studio deployment is applicable.

## Manual test
1. Open `/` in the dev server at roughly 1440px viewport width. Compare the full page with the supplied PNG, including the six-card grid, progress card, and design-spec panels.
2. Press Cmd/Ctrl+K, type `caching`, select a category, then try a nonsense query and clear it. Verify focus, filtering, and the empty state.
3. Use pagination arrows and page buttons. Verify current-page styling and first/last disabled states.
4. Advance progress from 35% and reset it. Click a color swatch and verify the clipboard and toast. Check the demo navigation controls by keyboard.
5. At 390px, check navigation, stacked sections, readable controls, and no horizontal page scroll. Enable reduced motion and repeat navigation.

## Implementation notes
- `design/index.html` was inspected during planning but was no longer present when implementation began. The PNG and its original stylesheet remained available.
- The root TypeScript configuration excludes the standalone Sanity reference sample under `agent/skills/`, which has its own dependencies and is not part of the Vertex app.
