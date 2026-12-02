# Vertex: commit the Sanity foundation and connect the catalog

## Goal and evidence

Finish the three Sanity handoff items: commit the staged implementation, verify a signed-in Studio editor and one complete published-content read, and wire the existing home catalog to Sanity. The current homepage uses three hardcoded sample cards. The hosted Studio and stored schema exist; the web and Studio point at the same private dataset, which had no published courses, lessons, instructors, or categories at the time of review.

Reviewed `AGENTS.md`; Sanity best practices for Next.js, TypeGen, images, and Studio deployment; security, frontend-design, and UI/UX guidance; installed Next.js fetching, Suspense, and data-security docs; the Git index; `app/page.tsx`, `app/home.module.css`, `components/home/`, the Sanity read layer, Studio config and schema, and the smoke script and prior handoff prompts. The existing homepage design and its responsive layout remain the source of truth.

## Implementation and expected files

1. Recheck and commit only the existing staged Sanity foundation as its own local commit. Do not stage unrelated prompts or local environment files.
2. Open the hosted Studio in the local browser. If needed, the user signs into Sanity directly and confirms the four editor lists load and a course form shows ordered modules and lesson references. Recheck the live schema and deployment. Redeploy the existing Studio/schema to the confirmed private target only if a verified mismatch blocks this flow. Do not deploy the Next.js app.
3. Use a complete published course if available. Otherwise, create one temporary, uniquely labeled set (category, instructor, course, lesson, and a test image if required) on the confirmed private dataset with the existing authorized editor session. Use generated document IDs and retain the returned IDs for cleanup. Verify draft isolation where practical, run the real Viewer-token smoke, and use the same fixture to check the local rendered catalog. Remove only the records and assets created for this test in dependency order, then confirm removal. If the editor session cannot write, stop the remote portion and ask the user to publish in Studio rather than minting or broadening credentials.
4. Replace the mock data in `components/home/home-library.tsx` with minimal, serializable card data loaded on the server in a small catalog adapter/component under `components/home/`, wired from `app/page.tsx`. Keep the home layout, breakpoints, keyboard shortcut, and current local catalog filtering. Do not add a course detail route or imply AI/video search is operational. Use loading, empty, request-error, and no-match states without hiding the home shell.
5. Update `sanity/lib/queries.ts`, `sanity/sanity.types.ts`, and `scripts/test-sanity-content.mjs` as needed to provide authored module count and calculate duration from published lesson durations. Omit duration if the total cannot be supported by the available lesson data; don't substitute sample values. Update `components/home/course-preview.tsx` and `app/home.module.css` to use the authored cover in the existing image slot with a neutral fallback. Use `sanity/lib/image.ts` for a sized URL, and document the live catalog and smoke workflow in `README.md`. Commit the catalog changes separately.

## Security and scope

- Keep all Sanity queries and credentials server-only. Browser props include only fields actually rendered or searched. Do not expose notes, raw Sanity documents, a browser token, or any write endpoint.
- If using the Next image optimizer, restrict remote images to the Sanity CDN and configured project/dataset path. Do not proxy arbitrary URLs or include tokens in image URLs.
- Preserve published-only perspective and existing revalidation behavior. Make the data source failure state generic and keep credentials and document contents out of logs. Do not alter dataset visibility, permissions, existing content, Clerk settings, or unrelated dependencies. No web deployment, AI search, ingestion, progress, or analytics work.
- The user later requested a Git push and PR. Push the current branch normally and open or reuse its PR against the repository default branch. Do not merge or force-push.

## Acceptance, checks, and exact manual steps

1. Run `npm run typegen -w studio`, `npm run sanity:test`, `npm exec -- tsc --noEmit --incremental false`, `npm run typecheck -w studio`, `npm run lint`, both production builds, and `git diff --check`/`git diff --cached --check`. Confirm diffs and commit hashes.
2. In the hosted Studio, sign in, open **Courses**, **Lessons**, **Instructors**, and **Categories**, and open the test or existing course. Confirm module and lesson order in the editor. Do not count an HTTP 200 as a signed-in check.
3. Run `npm run sanity:smoke -- <category-slug> <instructor-slug> <course-slug> <lesson-slug>`. Confirm category filtering, instructor association, and lesson-to-course membership and positions. If using a temporary record, place a distinct change in the lesson draft and confirm the reader still returns published content.
4. Open `/` in the local Next dev server. Confirm the published course shows its real title, cover, level, module count, and supported duration; check narrower layout. Use Command/Ctrl+K, submit its title, try a nonmatching term, and clear the search. Confirm `/studio` is still 404 in Next.js. Verify that the genuine empty state appears after fixture cleanup if the dataset is otherwise empty, allowing for the cache.
5. Report separately what was verified in the browser, what was verified via authenticated reads, and whether temporary content was removed.
