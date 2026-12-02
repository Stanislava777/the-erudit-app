import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import { buildSeed } from "./build-ndjson.mjs";
import { categories, courses, instructor, instructors } from "./content.mjs";
import { readWatchMetadata, watchUrl } from "./resolve-videos.mjs";

const read = (file) => readFile(new URL(file, import.meta.url), "utf8");
const snapshot = JSON.parse(await read("videos.json"));
const source = { categories, courses, instructors };

test("resolves an explicit public watch-page header and converts the full duration", () => {
  const id = "Sklc_fQBmcs";
  const markdown = `# [Example](${watchUrl(id)})\n**Visibility**: Public\n**Uploaded by**: [Publisher](https://www.youtube.com/@publisher)\n**Length**: 1:02:03\n## Description`;
  assert.deepEqual(readWatchMetadata(markdown, id), { author: "Publisher", durationSeconds: 3723 });
  assert.throws(() => readWatchMetadata(markdown, "3c-iBn73dDE"), /expected video/);
  assert.throws(() => readWatchMetadata(markdown.replace("Public", "Unlisted"), id), /visibility/);
  assert.throws(() => readWatchMetadata(markdown.replace("1:02:03", "1:60:03"), id), /duration/);
  assert.throws(() => readWatchMetadata(markdown.replace("**Length**", "Length"), id), /duration/);
  assert.throws(() => watchUrl("https://example.com/"), /Invalid YouTube video ID/);
});

test("generated documents, strong relationships, assets and video attribution agree with their sources", async () => {
  const { docs, assets } = buildSeed(snapshot);
  const ndjson = (await read("seed.ndjson")).trimEnd().split("\n").map((line) => JSON.parse(line));
  assert.deepEqual(ndjson, docs);
  for (const [path, svg] of assets) assert.equal(await read(path), svg);
  const ofType = (type) => docs.filter((doc) => doc._type === type);
  const byId = new Map(docs.map((doc) => [doc._id, doc]));
  const videoByWatch = new Map(snapshot.videos.map((video) => [video.watchUrl, video]));
  assert.equal(byId.size, docs.length);
  assert.equal(ofType("category").length, 6);
  assert.equal(ofType("instructor").length, 4);
  assert.equal(ofType("course").length, 10);
  assert.equal(ofType("lesson").length, 20);
  const findRef = (ref, type) => {
    assert.equal(ref._type, "reference");
    assert.equal(ref._weak, undefined);
    const doc = byId.get(ref._ref);
    assert.equal(doc?._type, type);
    return doc;
  };
  for (const [index, course] of ofType("course").entries()) {
    assert.equal(findRef(course.instructor, "instructor").slug.current, courses[index].instructor ?? instructor.slug);
    assert.equal(findRef(course.category, "category").slug.current, courses[index].category);
    assert.deepEqual(course.modules.map((module) => module.title), courses[index].modules.map((module) => module.title));
    for (const [moduleIndex, module] of course.modules.entries()) {
      assert.deepEqual(module.lessons.map((ref) => findRef(ref, "lesson").slug.current),
        courses[index].modules[moduleIndex].lessons.map(({ slug }) => slug));
    }
  }
  for (const lesson of ofType("lesson")) {
    const video = videoByWatch.get(lesson.videoUrl);
    assert.equal(lesson.durationSeconds, video.durationSeconds);
    assert.match(lesson.notes.at(-1).children[0].text, /Vertex Editorial/);
    assert(lesson.notes.at(-1).children[0].text.includes(video.channel));
    assert(lesson.resources.every(({ url }) => url.startsWith("https://")));
  }
  for (const doc of docs) {
    const image = doc.coverImage ?? doc.photo ?? doc.poster;
    if (!image) continue;
    assert.match(image._sanityAsset, /^image@file:\/\/\.\/assets\/[a-z0-9-]+\.svg$/);
    assert(assets.has(image._sanityAsset.slice("image@file://./".length)));
    assert(image.alt.length > 0 && image.alt.length <= 160);
  }
});

test("a shared topic in Portable Text resolves to multiple courses", async () => {
  const { docs: dataset } = buildSeed(snapshot);
  const query = `*[_type == "lesson" && (title match $keyword || pt::text(notes) match $keyword)]{
    "courses": *[_type == "course" && ^._id in modules[].lessons[]._ref].slug.current
  }`;
  const results = await (await evaluate(parse(query), { dataset, params: { keyword: "validation*" } })).get();
  const matches = new Set(results.flatMap(({ courses }) => courses));
  for (const slug of ["python-programming-and-testing", "sql-for-data-analysis", "http-apis-with-fastapi", "machine-learning-model-evaluation"]) {
    assert(matches.has(slug), `Missing cross-course validation match: ${slug}`);
  }
});

test("rejects incomplete or inconsistent seed inputs", () => {
  assert.throws(() => buildSeed({ ...snapshot, videos: snapshot.videos.slice(1) }), /No resolved video/);
  assert.throws(() => buildSeed({ ...snapshot, videos: [...snapshot.videos, snapshot.videos[0]] }), /Duplicate resolved video/);
  const invalid = structuredClone(snapshot);
  invalid.videos[0].durationSeconds = 0;
  assert.throws(() => buildSeed(invalid), /Invalid resolved video metadata/);

  const unlinked = structuredClone(source);
  unlinked.courses[0].category = "missing";
  assert.throws(() => buildSeed(snapshot, unlinked), /Missing referenced category/);
  const reused = structuredClone(source);
  reused.courses[0].modules[1].lessons[0].videoId = reused.courses[0].modules[0].lessons[0].videoId;
  assert.throws(() => buildSeed(snapshot, reused), /Reused lesson video/);
});

test("the web catalog reads the generated course counts and video durations", async () => {
  const { docs: dataset } = buildSeed(snapshot);
  const { CATALOG_QUERY } = await import("../../sanity/lib/queries.ts");
  const result = await (await evaluate(parse(CATALOG_QUERY), { dataset, params: { categorySlug: null } })).get();
  const durationFor = new Map(snapshot.videos.map((video) => [video.id, video.durationSeconds]));
  assert.equal(result.length, courses.length);
  for (const course of courses) {
    const row = result.find(({ slug }) => slug === course.slug);
    assert.equal(row.moduleCount, course.modules.length);
    assert.equal(row.totalDurationSeconds, course.modules.flatMap((module) => module.lessons)
      .reduce((seconds, lesson) => seconds + durationFor.get(lesson.videoId), 0));
  }
});
