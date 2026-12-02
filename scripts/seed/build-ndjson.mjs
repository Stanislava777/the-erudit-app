import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { categories, courses, instructor, instructors } from "./content.mjs";
import { assertSnapshotVideo, writeAtomic } from "./resolve-videos.mjs";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const levels = ["beginner", "intermediate", "advanced"];
const resourceTypes = ["article", "documentation", "download", "repository", "link"];
const idFor = (type, slug) => `vertex-seed.${type}.${slug}`;
const slugField = (current) => ({ _type: "slug", current });
const reference = (_ref) => ({ _type: "reference", _ref });

function text(value, label) {
  assert(typeof value === "string" && value.trim(), `Missing ${label}`);
  return value;
}

function slug(value, label) {
  assert(typeof value === "string" && slugPattern.test(value), `Invalid ${label} slug: ${value}`);
  return value;
}

function list(value, label, { min = 1, max = Infinity } = {}) {
  assert(Array.isArray(value) && value.length >= min && value.length <= max, `Invalid ${label} count`);
  return value;
}

function paragraphs(lines, label) {
  return list(lines, label).map((line, index) => ({
    _key: `paragraph-${index + 1}`,
    _type: "block",
    style: "normal",
    markDefs: [],
    children: [{ _key: "text", _type: "span", text: text(line, label), marks: [] }],
  }));
}

function artwork(color, index) {
  assert(/^#[0-9a-f]{6}$/i.test(color), "Invalid artwork color");
  const offset = (index % 4) * 18;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640">
  <rect width="640" height="640" rx="56" fill="${color}"/>
  <circle cx="${491 - offset}" cy="${150 + offset}" r="176" fill="#ffffff" opacity=".17"/>
  <path d="M56 ${519 - offset} 235 95l153 270 186-115M56 ${588 - offset}l179-288 153 148 186-115" fill="none" stroke="#fff4dd" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
}

export function buildSeed(snapshot, source = { categories, courses, instructors }) {
  assert(snapshot?.version === 1 && Array.isArray(snapshot.videos), "Invalid video snapshot version or records");
  const videos = new Map();
  for (const video of snapshot.videos) {
    assertSnapshotVideo(video);
    assert(!videos.has(video.id), `Duplicate resolved video: ${video.id}`);
    videos.set(video.id, video);
  }

  const docs = [];
  const docsById = new Map();
  const assets = new Map();
  const usedVideos = new Set();
  const push = (type, name, fields) => {
    const _id = idFor(type, slug(name, type));
    assert(!docsById.has(_id), `Duplicate ${type} slug: ${name}`);
    const doc = { _id, _type: type, slug: slugField(name), ...fields };
    docs.push(doc);
    docsById.set(_id, doc);
    return doc;
  };
  const image = (name, alt, color, index) => {
    const path = `assets/${slug(name, "image")}.svg`;
    assert(text(alt, "image alt text").length <= 160, `Image alt text is too long: ${name}`);
    const svg = artwork(color, index);
    assert(!assets.has(path) || assets.get(path) === svg, `Conflicting asset path: ${path}`);
    assets.set(path, svg);
    return { _type: "image", alt, _sanityAsset: `image@file://./${path}` };
  };
  const ref = (type, name) => {
    const id = idFor(type, slug(name, type));
    assert(docsById.has(id), `Missing referenced ${type}: ${name}`);
    return reference(id);
  };

  for (const category of list(source.categories, "categories")) {
    push("category", category.slug, {
      title: text(category.title, "category title"),
      description: text(category.description, "category description"),
    });
  }
  for (const [index, editor] of list(source.instructors, "instructors").entries()) {
    const expertise = list(editor.expertise, "instructor expertise").map((item) => text(item, "expertise"));
    assert(new Set(expertise).size === expertise.length, "Duplicate instructor expertise");
    const name = text(editor.name, "instructor name");
    push("instructor", editor.slug, {
      name,
      expertise,
      bio: paragraphs(editor.bio, "instructor bio"),
      photo: image(editor.slug, `Abstract ${name} profile mark`, editor.color ?? "#523b53", index),
    });
  }

  const courseDocs = [];
  for (const [courseIndex, course] of list(source.courses, "courses").entries()) {
    slug(course.slug, "course");
    const title = text(course.title, "course title");
    assert(levels.includes(course.level), `Invalid course level: ${course.level}`);
    const coverImage = image(`cover-${course.slug}`, `Abstract cover illustration for ${title}`, course.color, courseIndex + 1);
    const moduleKeys = new Set();
    const modules = list(course.modules, `${course.slug} modules`).map((module, moduleIndex) => {
      const _key = slug(module.slug, "module");
      assert(!moduleKeys.has(_key), `Duplicate module in ${course.slug}: ${_key}`);
      moduleKeys.add(_key);
      return {
        _type: "module",
        _key,
        title: text(module.title, "module title"),
        summary: text(module.summary, "module summary"),
        lessons: list(module.lessons, `${_key} lessons`).map((lesson, index) => {
          const video = videos.get(lesson.videoId);
          assert(video, `No resolved video for ${lesson.slug}: ${lesson.videoId}`);
          assert(!usedVideos.has(video.id), `Reused lesson video: ${video.id}`);
          usedVideos.add(video.id);
          const resources = list(lesson.resources, `${lesson.slug} resources`).map((item, index) => {
            assert(resourceTypes.includes(item.type), `Unsupported resource type: ${item.type}`);
            const url = new URL(item.url);
            assert(url.protocol === "https:" && !url.username && !url.password, `Invalid resource URL: ${item.url}`);
            return { _key: `resource-${index + 1}`, _type: "resource", type: item.type, title: text(item.title, "resource title"), description: text(item.description, "resource description"), url: url.href };
          });
          const doc = push("lesson", lesson.slug, {
            title: text(lesson.title, "lesson title"),
            videoUrl: video.watchUrl,
            poster: { ...coverImage, alt: `Editorial poster for ${lesson.title}` },
            durationSeconds: video.durationSeconds,
            freePreview: moduleIndex === 0 && index === 0,
            studentCount: 0,
            notes: paragraphs([...list(lesson.notes, "lesson notes"), `Video: “${video.title}” by ${video.channel} on YouTube. The accompanying practice notes are by Vertex Editorial.`], "lesson notes"),
            keyPoints: list(lesson.keyPoints, "lesson key points", { max: 8 }).map((point) => text(point, "key point")),
            resources,
          });
          assert(doc.poster.alt.length <= 160, `Lesson poster alt text is too long: ${lesson.slug}`);
          return { _key: lesson.slug, ...ref("lesson", lesson.slug) };
        }),
      };
    });
    courseDocs.push({
      slug: course.slug,
      fields: {
        title,
        summary: text(course.summary, "course summary"),
        coverImage,
        level: course.level,
        price: 0,
        popular: false,
        studentCount: 0,
        instructor: ref("instructor", course.instructor ?? instructor.slug),
        category: ref("category", course.category),
        learningOutcomes: list(course.outcomes, `${course.slug} learning outcomes`, { max: 8 }).map((item, index) => ({
          _key: `outcome-${index + 1}`, _type: "learningOutcome", icon: slug(item.icon, "outcome icon"),
          title: text(item.title, "outcome title"), description: text(item.description, "outcome description"),
        })),
        modules,
      },
    });
  }
  assert(usedVideos.size === videos.size, "Video snapshot contains entries not used by the current content");
  for (const course of courseDocs) push("course", course.slug, course.fields);
  return { docs, assets };
}

const seed = new URL("./", import.meta.url);

async function main() {
  const args = process.argv.slice(2);
  const check = args.length === 1 && args[0] === "--check";
  if (args.length && !check) throw new Error("Usage: node scripts/seed/build-ndjson.mjs [--check]");
  const snapshot = JSON.parse(await readFile(new URL("videos.json", seed), "utf8"));
  const { docs, assets } = buildSeed(snapshot);
  const ndjson = `${docs.map((doc) => JSON.stringify(doc)).join("\n")}\n`;
  const outputs = [...assets, ["seed.ndjson", ndjson]];
  if (check) {
    for (const [path, content] of outputs) {
      assert.equal(await readFile(new URL(path, seed), "utf8").catch(() => undefined), content, `${path} is missing or stale; run npm run seed:build`);
    }
  } else {
    await mkdir(new URL("assets/", seed), { recursive: true });
    for (const [path, content] of outputs) await writeAtomic(new URL(path, seed), content);
  }
  console.log(`${check ? "Verified" : "Built"} ${docs.length} documents and ${assets.size} local images.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error.message); process.exitCode = 1; });
}
