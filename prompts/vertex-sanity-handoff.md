# Vertex Sanity implementation and Git handoff

## Goal and findings

Make the requested Sanity implementation visible in Git and finish local setup. The files already exist on disk, but the Studio, web read layer, and smoke tests are untracked. The root integration files are modified but unstaged. The current web tree has no embedded Studio route. Do not rewrite the existing implementation or add learner-facing pages.

Reviewed `AGENTS.md`, the `sanity-best-practices` TypeGen guide, the `content-modeling-best-practices` reference vs. embedding guide, installed Next.js data-security and environment guides, the Studio configs and schemas, the web queries and client, and Git status.

## Implementation checklist

- [x] Include the standalone `studio/` workspace: manifest, CLI and Studio configs, TypeScript config, environment helper, and editor navigation.
- [x] Include the course, lesson, instructor, and category documents. Modules remain embedded in courses; learning outcomes and lesson resources remain structured objects.
- [x] Confirm the web build has no embedded `/studio` route.
- [x] Include the published-only server client, fetch helper, typed GROQ queries and readers, image helper, and tests.
- [x] Add `studio/.env.example` with only Studio project and dataset identifiers. Update `.gitignore` to allow that example and exclude nested dependencies and caches. Keep the root `.env.example` canonical and update `README.md` to point to both examples. Include the existing workspace wiring in `package.json`, `package-lock.json`, `eslint.config.mjs`, and `tsconfig.json`.
- [x] Regenerate and include `sanity/sanity.types.ts`; run checks and stage the implementation with explicit paths. Do not commit, push, deploy, publish content, or stage unrelated prompts.

## Security and acceptance

- The Viewer credential lives only in the ignored web `.env.local`; never put it in Studio, examples, Git, or logs. Leave existing private dataset access unchanged.
- Run `npm run typegen -w studio`, `npm run sanity:test`, `npm exec -- tsc --noEmit --incremental false`, `npm run typecheck -w studio`, `npm run lint`, `npm run build`, and `npm run build -w studio`. Run `git diff --cached --check` and inspect the staged paths. Both local `.env.local` files, dependencies, and build output must stay ignored.
- Manual editor check: run `npm run dev -w studio`, open `http://localhost:3333`, sign in, and verify Courses, Lessons, Instructors, and Categories. Open a course and verify modules and lesson references are edited in order inside the course form. For a live read check with published content, run `npm run sanity:smoke -- <category-slug> <instructor-slug> <course-slug> <lesson-slug>`.
