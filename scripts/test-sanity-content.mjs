import assert from "node:assert/strict";
import { before, test } from "node:test";
import { evaluate, parse } from "groq-js";
import { getSanityReadClient } from "../sanity/lib/client.ts";
import {
  getCatalog, getCategories, getCategory, getCourse, getInstructor, getInstructors, getLesson, getPopularCourses,
} from "../sanity/lib/content.ts";
import {
  CATALOG_QUERY, CATEGORIES_QUERY, CATEGORY_QUERY, COURSE_QUERY,
  INSTRUCTOR_QUERY, INSTRUCTORS_QUERY, LESSON_QUERY, POPULAR_COURSES_QUERY,
} from "../sanity/lib/queries.ts";

const slug = (current) => ({ current });
const ref = (_ref, _key = _ref) => ({ _ref, _key, _type: "reference" });
const data = [
  { _id: "teacher", _type: "instructor", name: "Ada", slug: slug("ada") },
  { _id: "another-teacher", _type: "instructor", name: "Grace", slug: slug("grace") },
  { _id: "web", _type: "category", title: "Web", slug: slug("web") },
  { _id: "ops", _type: "category", title: "Ops", slug: slug("ops") },
  { _id: "one", _type: "lesson", title: "Alpha", slug: slug("alpha"), durationSeconds: 180 },
  { _id: "two", _type: "lesson", title: "Zulu", slug: slug("zulu"), durationSeconds: 120 },
  { _id: "three", _type: "lesson", title: "Beta", slug: slug("beta"), durationSeconds: 60 },
  { _id: "incomplete", _type: "lesson", title: "Incomplete", slug: slug("incomplete") },
  { _id: "orphan", _type: "lesson", title: "Unassigned", slug: slug("unassigned") },
  {
    _id: "main",
    _type: "course",
    title: "Main Course",
    slug: slug("a-main"),
    popular: true,
    instructor: ref("teacher"),
    category: ref("web"),
    modules: [
      { _key: "practice", title: "Practice", lessons: [ref("two"), ref("one")] },
      { _key: "basics", title: "Basics", lessons: [ref("three")] },
    ],
  },
  {
    _id: "other",
    _type: "course",
    title: "Other Course",
    slug: slug("b-other"),
    instructor: ref("teacher"),
    category: ref("ops"),
    modules: [{ _key: "shared", title: "Shared", lessons: [ref("one"), ref("incomplete"), ref("missing")] }],
  },
];

const requests = new Map();

before(() => {
  process.env.SANITY_PROJECT_ID = "testproject";
  process.env.SANITY_DATASET = "test";
  delete process.env.SANITY_API_READ_TOKEN;
  assert.throws(getSanityReadClient, /SANITY_API_READ_TOKEN/);
  process.env.SANITY_API_READ_TOKEN = "test-only";

  const client = getSanityReadClient();
  assert.equal(client.config().perspective, "published");
  assert.equal(client.config().useCdn, false);
  client.fetch = async (query, params, options) => {
    requests.set(query, options);
    return (await evaluate(parse(query), { dataset: data, params })).get();
  };
});

test("catalog filters by category and empty lists return no matches", async () => {
  assert.deepEqual((await getCategories()).map(({ slug }) => slug), ["ops", "web"]);
  assert.deepEqual((await getCatalog()).map(({ slug }) => slug), ["a-main", "b-other"]);
  const [course] = await getCatalog("web");
  assert.equal(course.slug, "a-main");
  assert.equal(course.lessonCount, 3);
  assert.equal(course.moduleCount, 2);
  assert.equal(course.totalDurationSeconds, 360);
  assert.equal(course.instructor.slug, "ada");
  const [partial] = await getCatalog("ops");
  assert.equal(partial.moduleCount, 1);
  assert.equal(partial.totalDurationSeconds, null);
  assert.deepEqual(await getCatalog("missing"), []);
});

test("course curriculum keeps the author's module and lesson order", async () => {
  const course = await getCourse("a-main");
  assert.deepEqual(course.modules.map(({ title, moduleNumber }) => [title, moduleNumber]), [
    ["Practice", 1], ["Basics", 2],
  ]);
  assert.deepEqual(course.modules[0].lessons.map(({ lesson, lessonNumber }) => [lesson.slug, lessonNumber]), [
    ["zulu", 1], ["alpha", 2],
  ]);
  assert.equal(await getCourse("missing"), null);
});

test("lesson resolves course and numbering from the reference, not the title", async () => {
  const shared = await getLesson("alpha");
  assert.equal(shared.course.slug, "a-main");
  assert.deepEqual(shared.module, { _key: "practice", title: "Practice", moduleNumber: 1, lessonNumber: 2 });
  assert.equal((await getLesson("beta")).module.moduleNumber, 2);
  assert.equal((await getLesson("alpha", "b-other")).module.lessonNumber, 1);
  assert.equal(await getLesson("zulu", "b-other"), null);
  assert.equal((await getLesson("unassigned")).course, null);
  assert.equal(await getLesson("missing"), null);
});

test("instructor returns only their courses", async () => {
  const instructor = await getInstructor("ada");
  assert.deepEqual(instructor.courses.map(({ slug }) => slug), ["a-main", "b-other"]);
  assert.equal(await getInstructor("missing"), null);
});

test("popular courses, instructor directory and category lookup return the expected content", async () => {
  assert.deepEqual((await getPopularCourses()).map(({ slug }) => slug), ["a-main"]);
  assert.deepEqual((await getInstructors()).map(({ slug }) => slug), ["ada", "grace"]);
  assert.equal((await getCategory("web")).title, "Web");
  assert.equal(await getCategory("missing"), null);
});

test("published reads opt into the Next cache and tag all referenced content types", async () => {
  await Promise.all([
    getCatalog(), getCategories(), getCategory("web"), getCourse("a-main"),
    getLesson("alpha"), getInstructor("ada"), getInstructors(), getPopularCourses(),
  ]);

  for (const [query, types] of [
    [CATALOG_QUERY, ["course", "category", "instructor", "lesson"]],
    [CATEGORIES_QUERY, ["category"]],
    [CATEGORY_QUERY, ["category"]],
    [COURSE_QUERY, ["course", "lesson", "instructor", "category"]],
    [LESSON_QUERY, ["lesson", "course", "instructor", "category"]],
    [INSTRUCTOR_QUERY, ["instructor", "course", "category"]],
    [INSTRUCTORS_QUERY, ["instructor"]],
    [POPULAR_COURSES_QUERY, ["course", "category", "instructor"]],
  ]) {
    assert.deepEqual(requests.get(query), {
      cache: "force-cache",
      next: { revalidate: 60, tags: ["vertex:content", ...types.map((type) => `vertex:${type}`)] },
    });
  }
});
