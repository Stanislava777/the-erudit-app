import { BookIcon } from "@sanity/icons/Book";
import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField, slugField, studentCountField } from "./fields";

export const course = defineType({
  name: "course",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    slugField("title"),
    defineField({ name: "summary", type: "text", rows: 3, validation: (rule) => rule.required() }),
    imageField("coverImage"),
    defineField({
      name: "level",
      type: "string",
      options: {
        list: [
          { title: "Beginner", value: "beginner" },
          { title: "Intermediate", value: "intermediate" },
          { title: "Advanced", value: "advanced" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price (USD)",
      type: "number",
      description: "Use 0 for a free course.",
      validation: (rule) => rule.required().min(0).precision(2),
    }),
    defineField({ name: "popular", type: "boolean", initialValue: false }),
    studentCountField(),
    defineField({
      name: "learningOutcomes",
      type: "array",
      of: [defineArrayMember({ type: "learningOutcome" })],
      validation: (rule) => rule.required().min(1).max(8),
    }),
    defineField({
      name: "instructor",
      type: "reference",
      to: [{ type: "instructor" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "modules",
      type: "array",
      of: [defineArrayMember({ type: "module" })],
      validation: (rule) => rule.required().min(1).custom((modules) => {
        const seen = new Set<string>();
        for (const entry of (modules ?? []) as { lessons?: { _ref?: string }[] }[]) {
          for (const { _ref } of entry.lessons ?? []) {
            if (!_ref) continue;
            if (seen.has(_ref)) return "Add each lesson only once per course.";
            seen.add(_ref);
          }
        }
        return true;
      }),
    }),
  ],
  preview: { select: { title: "title", subtitle: "instructor.name", media: "coverImage" } },
});
