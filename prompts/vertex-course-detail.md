# Vertex course detail

## Goal

Implement `/courses/[courseSlug]` from `design/vertex-course.png`, using the existing published Sanity seed as the source of truth. Match the reference’s cream frame, serif typography, cover-and-description hero, outcomes grid, curriculum accordion and bottom learning panel. Stack the layout sensibly on phones and reuse the shared header and Clerk controls.

## Context and decisions

- Read `AGENTS.md`, the `sanity-best-practices`, `frontend-design` and `ui-ux-pro-max` skills, the Sanity Next.js/GROQ references and installed Next.js App Router, Server/Client Components and image guides. The screenshot overrides new design-system recommendations.
- Inspected the home catalog and cards, shared header and auth controls, existing lesson route, Sanity course query and server fetch helpers, and the course seed and cover artwork.
- A live read confirmed that `nextjs-app-development` is published as “Next.js App Development,” with two modules. Keep its actual title, cover, outcomes and counts. Do not edit or reimport seed content or change the Studio just to reproduce mock data.
- The project has no progress backend. Keep the bottom panel, state that progress tracking is unavailable, and use “Start Learning” to open the first published lesson. Do not seed a percentage or imply a true resume action. Bookmarking is browser-local only, not account sync.

## Implementation

- Add `app/courses/[courseSlug]/page.tsx`, its course CSS module and small interactive components for bookmarking and curriculum disclosure as needed.
- Validate the slug, resolve `getCourse()` on the server, and handle missing courses with Next.js `notFound()`. Preserve the existing cached Sanity reads and the public browsing behavior. Use the existing Sanity image builder and accessible fallback for missing cover art.
- Show supported hero metadata, popular badge only when flagged, and module and course durations derived from published lesson durations. Omit a total when any referenced duration is missing rather than presenting a partial sum as a complete one.
- Render actual ordered modules, outcome cards and links to published lessons. Show the first six modules and reveal the remainder when applicable. Handle empty curriculum and missing lesson references without dead links. Use the same first-lesson destination in both learning actions.
- Update `components/home/home-catalog.ts` and `components/home/course-preview.tsx` to expose course detail links. Update the existing lesson breadcrumb to link back to its course. Reuse shared design components where they fit the reference.
- Keep Sanity tokens and reads server-side, only hand serializable display data to client components, use a namespaced key for browser-local bookmark state, and keep public routes public. No new dependencies, backend writes, auth changes or deployment.

## Acceptance and checks

- The real course page follows the desktop reference at 1024px and remains readable and usable without horizontal overflow at phone widths. Keyboard users can expand modules, follow lessons and toggle the bookmark.
- Published content drives the display and invalid or unknown slugs show a not-found page. Unavailable data is neither fabricated nor shown as editable.
- Run `npx tsc --noEmit`, `npm run lint`, `npm run build`, `npm run sanity:test`, and the live `npm run sanity:smoke -- web-development vertex-editorial nextjs-app-development nextjs-routing-and-rendering`. Start `npm run dev` and verify the course and lesson routes.

## Manual test

1. Open `http://localhost:3000/#courses` and select “Next.js App Development.” Confirm `/courses/nextjs-app-development` shows the published title, image, two outcomes and two modules in the reference layout.
2. Expand the first module with Enter or Space and follow the lesson link. Confirm it lands on `/courses/nextjs-app-development/lessons/nextjs-routing-and-rendering`. Follow the course breadcrumb back and check that both “Start Learning” links point to that same lesson.
3. Toggle Bookmark, reload to verify the local state, then toggle it off. Confirm the progress panel does not claim progress.
4. Repeat the layout and keyboard checks at 1024px and 390px. Visit `/courses/no-such-course` and confirm Next.js shows its not-found UI.
