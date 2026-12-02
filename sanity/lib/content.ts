import "server-only";

import { sanityFetch } from "./fetch.ts";
import {
  CATALOG_QUERY,
  CATEGORIES_QUERY,
  CATEGORY_QUERY,
  COURSE_QUERY,
  INSTRUCTOR_QUERY,
  INSTRUCTORS_QUERY,
  LESSON_QUERY,
  POPULAR_COURSES_QUERY,
} from "./queries.ts";

export function getCatalog(categorySlug: string | null = null) {
  return sanityFetch({
    query: CATALOG_QUERY,
    params: { categorySlug },
    types: ["course", "category", "instructor", "lesson"],
  });
}

export function getCategories() {
  return sanityFetch({ query: CATEGORIES_QUERY, types: ["category"] });
}

export function getPopularCourses() {
  return sanityFetch({
    query: POPULAR_COURSES_QUERY,
    types: ["course", "category", "instructor"],
  });
}

export function getCategory(slug: string) {
  return sanityFetch({ query: CATEGORY_QUERY, params: { slug }, types: ["category"] });
}

export function getInstructors() {
  return sanityFetch({ query: INSTRUCTORS_QUERY, types: ["instructor"] });
}

export async function getCourse(slug: string) {
  const course = await sanityFetch({
    query: COURSE_QUERY,
    params: { slug },
    types: ["course", "lesson", "instructor", "category"],
  });
  if (!course) return null;

  return {
    ...course,
    modules: (course.modules ?? []).map((module, index) => ({
      ...module,
      moduleNumber: index + 1,
      lessons: (module.lessons ?? []).map((reference, position) => ({
        ...reference,
        lessonNumber: position + 1,
      })),
    })),
  };
}

export async function getLesson(lessonSlug: string, courseSlug: string | null = null) {
  const result = await sanityFetch({
    query: LESSON_QUERY,
    params: { lessonSlug, courseSlug },
    types: ["lesson", "course", "instructor", "category"],
  });
  if (!result) return null;

  const { course, ...lesson } = result;
  if (!course) return courseSlug === null ? { ...lesson, course: null, module: null } : null;

  const { modules, ...courseSummary } = course;
  for (const [index, entry] of (modules ?? []).entries()) {
    const position = entry.lessonIds?.indexOf(lesson._id) ?? -1;
    if (position === -1) continue;

    return {
      ...lesson,
      course: courseSummary,
      module: { _key: entry._key, title: entry.title, moduleNumber: index + 1, lessonNumber: position + 1 },
    };
  }
  return courseSlug === null ? { ...lesson, course: null, module: null } : null;
}

export function getInstructor(slug: string) {
  return sanityFetch({
    query: INSTRUCTOR_QUERY,
    params: { slug },
    types: ["instructor", "course", "category"],
  });
}
