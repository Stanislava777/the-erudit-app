import { StackIcon } from "@sanity/icons/Stack";
import { defineArrayMember, defineField, defineType } from "sanity";

export const courseModule = defineType({
  name: "module",
  type: "object",
  icon: StackIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "summary", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({
      name: "lessons",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "lesson" }] })],
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "summary" } },
});
