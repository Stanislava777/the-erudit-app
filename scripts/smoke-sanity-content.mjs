import assert from "node:assert/strict";
import { getCatalog, getCategories, getCourse, getInstructor, getLesson } from "../sanity/lib/content.ts";

const [categorySlug, instructorSlug, courseSlug, lessonSlug] = process.argv.slice(2);
assert(categorySlug && instructorSlug && courseSlug && lessonSlug,
  "Usage: npm run sanity:smoke -- <category-slug> <instructor-slug> <course-slug> <lesson-slug>");

const [categories, catalog, course, lesson, instructor] = await Promise.all([
  getCategories(),
  getCatalog(categorySlug),
  getCourse(courseSlug),
  getLesson(lessonSlug, courseSlug),
  getInstructor(instructorSlug),
]);

assert(categories.some((category) => category.slug === categorySlug), "Category not found");
assert(catalog.some((entry) => entry.slug === courseSlug), "Course missing from filtered catalog");
assert(course, "Course not found");
assert(lesson?.module, "Lesson missing from course");
assert(instructor?.courses.some((entry) => entry.slug === courseSlug), "Course missing from instructor");

console.dir({
  course: course.title,
  modules: course.modules.map(({ moduleNumber, title, lessons }) => ({
    moduleNumber, title, lessons: lessons.map(({ lesson }) => lesson?.title),
  })),
  lesson: { title: lesson.title, module: lesson.module, notes: lesson.notes },
  instructor: instructor.name,
}, { depth: null });
