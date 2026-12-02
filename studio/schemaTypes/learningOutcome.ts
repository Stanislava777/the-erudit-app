import { TargetIcon } from "@sanity/icons/Target";
import { defineField, defineType } from "sanity";

export const learningOutcome = defineType({
  name: "learningOutcome",
  type: "object",
  icon: TargetIcon,
  fields: [
    defineField({
      name: "icon",
      type: "string",
      description: "An icon identifier, such as code or layers.",
      validation: (rule) => rule.required().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "text", rows: 2, validation: (rule) => rule.required() }),
  ],
});
