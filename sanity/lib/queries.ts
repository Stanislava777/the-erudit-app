import { defineQuery } from "next-sanity";

const categorySummary = /* groq */ `"category": category->{_id, title, "slug": slug.current}`;
const instructorSummary = /* groq */ `"instructor": instructor->{_id, name, "slug": slug.current, photo, expertise}`;
const courseSummary = /* groq */ `
  _id, title, "slug": slug.current, summary, coverImage, level, price, popular, studentCount,
  ${categorySummary},
  "lessonCount": coalesce(count(modules[].lessons[]._ref), 0)
`;

export const CATALOG_QUERY = defineQuery(`
  *[_type == "course" && ($categorySlug == null || category->slug.current == $categorySlug)]
    | order(title asc, _id asc) {
    ${courseSummary},
    ${instructorSummary},
    "moduleCount": coalesce(count(modules), 0),
    "totalDurationSeconds": {
      "durations": (modules[].lessons[]->durationSeconds)[@ > 0],
      "references": count(modules[].lessons[]._ref)
    }{
      "total": select(references > 0 && count(durations) == references => math::sum(durations))
    }.total
  }
`);

export const CATEGORIES_QUERY = defineQuery(`
  *[_type == "category"] | order(title asc, _id asc) {
    _id, title, "slug": slug.current, description
  }
`);

export const POPULAR_COURSES_QUERY = defineQuery(`
  *[_type == "course" && popular == true] | order(title asc, _id asc) {
    ${courseSummary},
    ${instructorSummary}
  }
`);

export const CATEGORY_QUERY = defineQuery(`
  *[_type == "category" && slug.current == $slug][0]{
    _id, title, "slug": slug.current, description
  }
`);

export const INSTRUCTORS_QUERY = defineQuery(`
  *[_type == "instructor"] | order(name asc, _id asc) {
    _id, name, "slug": slug.current, photo, expertise
  }
`);

export const COURSE_QUERY = defineQuery(`
  *[_type == "course" && slug.current == $slug][0]{
    ${courseSummary},
    ${instructorSummary},
    learningOutcomes[]{_key, icon, title, description},
    modules[]{
      _key, title, summary,
      lessons[]{
        _key,
        "lesson": @->{_id, title, "slug": slug.current, poster, durationSeconds, freePreview}
      }
    }
  }
`);

export const LESSON_QUERY = defineQuery(`
  *[_type == "lesson" && slug.current == $lessonSlug][0]{
    _id, title, "slug": slug.current, videoUrl, poster, durationSeconds, freePreview,
    studentCount, notes, keyPoints, proTip, resources[]{_key, type, title, description, url},
    "course": *[
      _type == "course" &&
      ($courseSlug == null || slug.current == $courseSlug) &&
      ^._id in modules[].lessons[]._ref
    ] | order(slug.current asc, _id asc)[0]{
      _id, title, "slug": slug.current,
      ${categorySummary},
      ${instructorSummary},
      modules[]{_key, title, "lessonIds": lessons[]._ref}
    }
  }
`);

export const INSTRUCTOR_QUERY = defineQuery(`
  *[_type == "instructor" && slug.current == $slug][0]{
    _id, name, "slug": slug.current, photo, expertise, bio,
    "courses": *[_type == "course" && instructor._ref == ^._id]
      | order(title asc, _id asc) {
      ${courseSummary}
    }
  }
`);
