import { defineArrayMember, defineType } from "sanity";
import { PhotoIcon } from "@heroicons/react/20/solid";

// above your defineType
const colorList = [
  { label: "Cyan", value: "#00add8" },
  { label: "Navy (for cyan)", value: "#0b1f2a" },
  { label: "Black", value: "#000000" },
  { label: "Green", value: "#bbf7d0" },
  { label: "Custom...", value: "custom" }, // opens the color picker
];
export const blockContent = defineType({
  title: "Block Content",
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      /* for text style for content */
      styles: [
        { title: "Normal", value: "normal" },
        // {title:"Large",value:"lg"},
        { title: "Heading", value: "heading" },
        { title: "Quote", value: "blockquote" },
        { title: "CMD", value: "cmd" },
      ],

      /* for paragraph listing */
      lists: [{ title: "Bullet", value: "bullet" }],
      /* for decorator of text */
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [
          {
            title: "URL",
            name: "link",
            type: "object",
            fields: [
              {
                title: "URL",
                name: "href",
                type: "url",
              },
            ],
          },
          //simple text input color
          {
            title: "Text and Background",
            name: "colorStyle",
            type: "object",
            fields: [
              { title: "Text Color", name: "text", type: "simplerColor", options: { colorList } },
              { title: "Background Color", name: "background", type: "simplerColor", options: { colorList } },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      icon: PhotoIcon,
      options: {
        hotspot: true,
      },
    }),
    defineArrayMember({
      type: "codeContent",
    }),
  ],
});



