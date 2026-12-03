# Vertex All Courses page

## Goal

Add a public `/courses` page that lists all published Sanity courses. Keep it simple: the existing Vertex header and frame, an “All Courses” heading, and the existing responsive course cards. No new design system, filters, sorting UI, or pagination.

## Context and decisions

- Reviewed `AGENTS.md`, the `sanity-best-practices`, `frontend-design` and `ui-ux-pro-max` skills, and the installed Next.js layout and data-fetching guides. The UI/UX skill's search script is unavailable locally; use its built-in accessibility and responsive guidance without introducing new visuals.
- Inspected the home catalog loader, shared header and cards, home styles, existing course and lesson routes, search empty state, Clerk middleware, and Next.js configuration.
- Reuse `getHomeCatalog()` on the server and keep the published catalog's existing alphabetical order. Keep the existing home section and layout. Point catalog navigation to the new route.

## Implementation

- Add `app/courses/page.tsx` with page metadata and a server-rendered catalog inside a Suspense boundary. Reuse shared cards and responsive grid styles. Show distinct loading, empty, and unavailable states.
- Adjust `components/home/course-preview.tsx` and `app/home.module.css` as needed so card headings follow the page heading without changing their appearance on home.
- Update catalog links in `components/home/home-header.tsx`, `components/home/home-library.tsx`, `app/courses/[courseSlug]/page.tsx`, `app/courses/[courseSlug]/lessons/[lessonSlug]/page.tsx`, and `components/search/search-results.tsx`.
- Keep browsing public and Sanity credentials server-only. Preserve existing local edits. No dataset writes, schema changes, deployment, or new dependencies.

## Acceptance and checks

- `/courses` shows all courses returned by the live published catalog, with keyboard-accessible detail links, clear state messages, and a single column on phones.
- Shared catalog links lead to `/courses`; existing course and lesson routes still work.
- Run type check, lint, production build, Sanity tests, and live Sanity smoke. Verify the rendered routes against the running dev server.

## Manual test

1. Open `/`, then click **Courses** or **View all courses**. Confirm `/courses` opens with the full published catalog.
2. Tab to **Next.js App Development** and press Enter. Confirm the detail page opens and its **All Courses** breadcrumb returns to `/courses`.
3. Open `/courses` at 390px. Confirm the cards stack and the page has no horizontal scrolling.
