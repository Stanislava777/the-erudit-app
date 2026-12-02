import { PlayIcon } from "@sanity/icons/Play";
import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField, slugField, studentCountField } from "./fields";

export const lesson = defineType({
  name: "lesson",
  type: "document",
  icon: PlayIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    slugField("title"),
    defineField({
      name: "videoUrl",
      title: "Video URL",
      description: "Use the HTTPS URL for the hosted video, not a file upload.",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
    imageField("poster"),
    defineField({
      name: "durationSeconds",
      title: "Duration (seconds)",
      type: "number",
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: "freePreview",
      type: "boolean",
      initialValue: false,
      description: "Displays a Free Preview badge. Does not control access.",
    }),
    studentCountField(),
    defineField({
      name: "notes",
      type: "blockContent",
      validation: (rule) => rule.required().min(1),
    }, { aliasFor: "array" }),
    defineField({
      name: "keyPoints",
      type: "array",
      of: [defineArrayMember({ type: "string", validation: (rule) => rule.required() })],
      validation: (rule) => rule.required().min(1).max(8),
    }),
    defineField({ name: "proTip", type: "text", rows: 3 }),
    defineField({
      name: "resources",
      type: "array",
      of: [defineArrayMember({ type: "resource" })],
    }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current", media: "poster" } },
});
