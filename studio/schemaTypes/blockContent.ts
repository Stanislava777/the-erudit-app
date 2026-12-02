import { defineArrayMember, defineField, defineType } from "sanity";

export const blockContent = defineType({
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      marks: {
        annotations: [
          defineArrayMember({
            name: "link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                type: "url",
                validation: (rule) => rule.required().uri({ scheme: ["https", "http", "mailto"] }),
              }),
            ],
          }),
        ],
      },
    }),
  ],
});
