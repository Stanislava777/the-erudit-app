import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField, slugField } from "./fields";

export const instructor = defineType({
  name: "instructor",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    slugField("name"),
    imageField("photo"),
    defineField({
      name: "expertise",
      type: "array",
      of: [defineArrayMember({ type: "string", validation: (rule) => rule.required() })],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: "bio",
      type: "blockContent",
      validation: (rule) => rule.required().min(1),
    }, { aliasFor: "array" }),
  ],
  preview: { select: { title: "name", subtitle: "slug.current", media: "photo" } },
});
