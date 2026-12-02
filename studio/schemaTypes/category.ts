import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";
import { slugField } from "./fields";

export const category = defineType({
  name: "category",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    slugField("title"),
    defineField({ name: "description", type: "text", rows: 3, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "title", subtitle: "description" } },
});
