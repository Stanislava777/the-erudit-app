# Vertex Sanity checklist parity

## Goal and inspected code

Match the requested file layout and eight-query count without rewriting the existing Studio or adding learner pages. Reviewed `AGENTS.md`, the Sanity schema/TypeGen and content modeling guidance, installed Next.js data-security guidance, Studio schema files and package, the web Sanity client, reader and query files, and GROQ test fixtures. Confirmed the installed extractor does not offer `--force` and `@sanity/icons` v5 exports individual icon subpaths.

## Implementation

- Keep the standalone `studio/` workspace and existing env, dependency, lint, and TypeScript conventions. Remove the empty legacy `sanity/schemaTypes/` directory; the other embedded Studio paths are already gone.
- Move the inline learning outcome and resource schemas into `studio/schemaTypes/learningOutcome.ts` and `resource.ts`; define reusable Portable Text in `blockContent.ts` and reference it in lesson notes and instructor bio. Preserve field names, stored object `_type` names, and validation; no data migration.
- Update `studio/package.json` and the lockfile to `@sanity/icons` v5 for Studio schema icon subpath imports. Leave Sanity's transitive dependencies alone. Keep the existing extraction command without `--force`.
- Add `sanity/lib/token.ts` as a lazy server-only Viewer token accessor; call it from the published-only client. Do not mint or expose credentials or change cache policy.
- In `sanity/lib/queries.ts` and `content.ts`, keep the five existing reads and add three: popular courses, instructor directory, and category by slug. These fill out the eight typed reads without adding routes. Project summary fields for lists, use parameterized slugs, and preserve deterministic ordering and cache tags.
- Regenerate `sanity/sanity.types.ts`; update the fixture tests and README. Update the already staged Sanity handoff, without committing or touching unrelated files. No remote deployment or content changes.

## Acceptance and tests

1. Run `npm run typegen -w studio`; expect eight typed queries. Run `npm run sanity:test`, including popular filtering, instructor listing, category lookup/missing results, and cache tags. Run both TypeScript checks, lint, both production builds, and `git diff --cached --check`.
2. Run `npm run dev -w studio`, open `http://localhost:3333`, sign in, and open a course and lesson. Confirm modules are embedded in courses and that outcomes, resources, lesson notes, and instructor bio can be edited. The Next.js route table must not contain `/studio`.
3. If published documents are available, run `npm run sanity:smoke -- <category-slug> <instructor-slug> <course-slug> <lesson-slug>` from the root with the ignored Viewer token. Never print secrets or claim a live test passed if not run.
