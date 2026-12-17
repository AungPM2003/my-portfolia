import { defineField } from "sanity";

const languages = [
  { title: "Typescript", value: "typescript" },
  { title: "Python", value: "python" },
  { title: "Golang", value: "go" },
]

export const codeContent = defineField({
  type: "code",
  name: "codeContent",
  title: "Code with all options",
  options: {
    language: "typescript",
    languageAlternatives: languages,
    withFilename: true,
    disableFullscreen: false,
  },
});
