# Vertex sample catalog

This seed contains 10 courses, 20 modules, 20 lessons with distinct public YouTube videos, six categories, and four instructor profiles. The seven expansion courses are in `expansion.mjs`. The notes and illustrations are original; each lesson credits its video publisher, and the fictional instructors do not represent those publishers. No video, captions or creator portraits are redistributed, and no search or transcript records are generated.

## Rebuild or update

From the repository root, run `npm ci` and then:

```sh
npm run seed:build
npm run seed:check
```

The offline builder reads the checked-in `videos.json`, validates it against the authored lesson list in `content.mjs`, then writes `seed.ndjson` and `assets/*.svg`. `--check` (included in `seed:check`) fails if a generated artifact is missing or differs from a fresh build.

To change the video lineup, edit `content.mjs` and run:

```sh
npm run seed:resolve
npm run seed:build
npm run seed:check
```

The resolver requires an installed, authenticated Firecrawl CLI (`firecrawl --status`). It checks public watch-page metadata for the exact ID and duration, and cross-checks the publisher and embed URL against YouTube's public oEmbed endpoint. If either source fails or reports conflicting data, `videos.json` is not overwritten. The oEmbed check verifies that YouTube serves embed metadata, not that playback will work in every region or remain available indefinitely. Ordinary offline rebuilds do not contact YouTube or require Firecrawl credentials.

## Import into Sanity

Review the seed first. Importing creates **published** documents; the web catalog can show them after its next revalidation. Use an existing editor CLI session and an explicitly approved private dataset. From the repository root, substitute the actual project ID and private dataset name:

```sh
npm exec -w studio -- sanity datasets import ../scripts/seed/seed.ndjson \
  --project-id <project-id> --dataset <private-dataset> --missing
```

Import from the file, not stdin: `_sanityAsset` paths are relative to the NDJSON file, and the CLI uploads those local images and sets their references. Keep `assets/` alongside `seed.ndjson`. The stable `vertex-seed.*` document IDs make `--missing` safe to rerun without intentionally replacing edited documents. Do not use `--replace` on a shared dataset. Before importing into a nonempty dataset, check for existing courses with conflicting slugs.

If an import fails after creating documents but before uploading their images, inspect those documents before retrying. `--missing` skips images on existing documents, so it will not repair an interrupted asset upload automatically.

After import, check Studio for 10 seed courses, 20 lessons, six categories, and four instructors. Open a course, expand its modules, and confirm the cover, ordered lesson links, poster, duration, and notes. To check the dataset with the existing Studio schema, run `npm exec -w studio -- sanity documents validate --yes --project-id <project-id> --dataset <private-dataset>`. Run the linked read smoke from the root with the web Viewer token configured:

```sh
npm run sanity:smoke -- artificial-intelligence samira-patel practical-llm-applications llm-retrieval-augmented-generation
```

Use `seed:check` before import. Sanity's document validator cannot confirm published image references until the importer has uploaded the assets.

## Index YouTube moments offline

`video-index.ndjson` is an additive chapter-only index from the seeded publishers’ public video descriptions. It contains chapter labels and start seconds, not video or transcript copies. To rebuild, save a Firecrawl Markdown extraction of each public watch page as `<videoId>.md` in a scratch directory, then run:

```sh
node scripts/seed/index-video-moments.mjs --descriptions /path/to/descriptions --output /path/to/new-video-index.ndjson
```

For videos you own or have permission to index, optionally add `--captions /path/to/authorized-captions`. Each `<videoId>.json` contains `[{ "startSeconds": 123, "text": "Short caption text" }]` from the caption cues, not guessed timestamps. Keep that input and any caption-bearing output outside Git. Verify the markers and preflight IDs against the private dataset before using `sanity datasets import ... --missing`. That flag intentionally skips existing records; for changes to an already indexed video, review and update only that document through Studio.
