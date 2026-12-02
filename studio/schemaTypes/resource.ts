import { LinkIcon } from "@sanity/icons/Link";
import { defineField, defineType } from "sanity";

export const resource = defineType({
  name: "resource",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "type",
      type: "string",
      options: { list: ["article", "documentation", "download", "repository", "link"] },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["https", "http"] }),
    }),
  ],
});
