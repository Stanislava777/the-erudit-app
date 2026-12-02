import { defineField } from "sanity";

export function slugField(source: "title" | "name") {
  return defineField({
    name: "slug",
    type: "slug",
    options: { source },
    validation: (rule) => rule.required().custom((slug) =>
      !slug?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)
        ? true
        : "Use lowercase letters, digits and single hyphens.",
    ),
  });
}

export function imageField(name: string) {
  return defineField({
    name,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternative text",
        type: "string",
        validation: (rule) => rule.required().max(160),
      }),
    ],
    validation: (rule) => rule.required().assetRequired(),
  });
}

export function studentCountField() {
  return defineField({
    name: "studentCount",
    type: "number",
    initialValue: 0,
    validation: (rule) => rule.required().integer().min(0),
  });
}
