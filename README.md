This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
## Vertex content and Studio

The Next.js app runs at the repository root. The standalone Studio is the `studio/` workspace and runs separately; Next.js does not serve `/studio`.

1. Run `npm ci` at the root. Use an existing **private** Sanity dataset, or provision a private one in Sanity Manage.
2. Copy [`studio/.env.example`](studio/.env.example) to `studio/.env.local` and fill in the project and dataset. In the root `.env.local`, set `SANITY_PROJECT_ID`, `SANITY_DATASET`, and a Sanity **Viewer** token in `SANITY_API_READ_TOKEN` using [`.env.example`](.env.example) as a reference. If upgrading from the embedded scaffold, move the old `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` values to these new names. Do not copy the token into Studio.
3. If prompted by Sanity, add `http://localhost:3333` as a CORS origin with credentials. Run `npm run dev -w studio`, open [localhost:3333](http://localhost:3333), then sign in with a Sanity project editor account. The editor has lists for Courses, Lessons, Instructors, and Categories. Add and reorder modules inside a course.
4. After changing schemas or queries run `npm run typegen -w studio` and commit the regenerated `sanity/sanity.types.ts`. Run `npm run sanity:test` for local query and data-layer tests with no credentials.
5. To verify the private dataset after publishing a category, instructor, course and its lessons, run `npm run sanity:smoke -- <category-slug> <instructor-slug> <course-slug> <lesson-slug>`. Confirm course order and module/lesson positions. Edit a lesson's notes without publishing and rerun: the output should still show the published version.

Web Server Components can import `getCatalog`, `getPopularCourses`, `getCategories`, `getCategory`, `getCourse`, `getLesson`, `getInstructors`, and `getInstructor` from `sanity/lib/content.ts`. `getLesson(lessonSlug, courseSlug)` disambiguates a shared lesson; a standalone lesson has no course or module context. The readers do not access drafts or write data.

The home catalog reads published courses from Sanity on the server. It shows the authored cover and module count, and shows total duration only when all referenced lessons have a published duration. The homepage search filters the displayed catalog by title, summary, or level; it does not search lesson videos. If the dataset has no published courses, the catalog shows an empty state instead of sample cards.

To generate, verify, or explicitly import the sample catalog, see [`scripts/seed/README.md`](scripts/seed/README.md).

### Lesson and video search

Submit a topic from the homepage or open `/search?q=validation`. Search uses published lessons and indexed video moments from the private Sanity dataset. For a chapter link, search `props` and choose the React result **Watch from 50:44**. The browser only receives the result cards, not the Sanity token or transcript index.

The base search works with the existing Sanity Viewer token. Optional Context/OpenAI query expansion is described in [`sanity/search-context.md`](sanity/search-context.md). See the [seed guide](scripts/seed/README.md#index-youtube-moments-offline) for chapter and authorized caption ingestion. Run `npm run search:test` for the focused checks.

These readers cache published responses on the Next.js server. Reads become eligible for time-based revalidation after 60 seconds and carry `vertex:content` plus relevant type tags (`vertex:course`, `vertex:lesson`, `vertex:instructor`, `vertex:category`). No webhook or browser-side Sanity read is configured.

For a confirmed deployment target, sign in with `npm exec -w studio -- sanity login`, run `npm run deploy -w studio` to deploy the Studio application, then run `npm exec -w studio -- sanity schemas deploy`. Set the Studio deployment and web runtime variables in their respective environments.
