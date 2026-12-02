import { defineArrayMember, defineField, defineType } from "sanity";

const startSeconds = () => defineField({
  name: "startSeconds", type: "number", validation: (rule) => rule.required().integer().min(0),
});

export const video = defineType({
  name: "video",
  title: "Video index",
  type: "document",
  fields: [
    defineField({ name: "providerId", type: "string", validation: (rule) => rule.required().regex(/^[\w-]{11}$/) }),
    defineField({ name: "url", type: "url", validation: (rule) => rule.required().uri({ scheme: ["https"] }) }),
    defineField({ name: "chapters", type: "array", of: [defineArrayMember({
      name: "chapter", type: "object", fields: [
        startSeconds(),
        defineField({ name: "label", type: "string", validation: (rule) => rule.required().max(200) }),
      ],
    })] }),
    defineField({ name: "chunks", type: "array", of: [defineArrayMember({
      name: "chunk", type: "object", fields: [
        startSeconds(),
        defineField({ name: "text", type: "text", validation: (rule) => rule.required().max(400) }),
      ],
    })] }),
  ],
  preview: { select: { title: "providerId", subtitle: "url" } },
});
