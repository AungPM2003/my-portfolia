import { PortableTextComponents } from "next-sanity";
import Image from "next/image";
import { urlFor } from "./lib/image";
import HighLighter from "@/app/_components/SyntaxHighlighter";
import { toPlainText } from "@portabletext/toolkit";
import { slugify } from "@/app/lib/slugify";
// import { Refractor,registerLanguage } from "react-refractor";
// import typescript from "refractor/typescript";

export const components: PortableTextComponents = {
  types: {
    image: (props) =>
      props.value ? (
        <Image
          src={urlFor(props.value)
            .width(600)
            .height(400)
            .fit("crop")
            .quality(100)
            .auto("format")
            .url()}
          alt={props?.value?.alt || ""}
          width={600}
          height={400}
        />
      ) : null,
    codeContent: ({ value }) => (
      <HighLighter
        language={value.language}
        filename={value.filename}
        codeString={value.code}
      />
    ),
  },
  marks: {
    colorStyle: ({ children, value }) => (
      <span
        style={{
          color: value?.text?.value,
          backgroundColor: value?.background?.value,
        }}
        className="rounded-md px-1 py-0.5"
      >
        {children}
      </span>
    ),
  },
  block: {
    normal: ({ children }) => (
      <p className="text-bodyText py-2 font-sans text-[17px] leading-[1.7] tracking-wider text-pretty">
        {children}
      </p>
    ),
    heading: ({ children, value }) => (
      <h2
        id={slugify(toPlainText(value))}
        className="text-headings scroll-mt-14 py-4 font-mono text-[22px]/6 font-semibold"
      >
        {" "}
        {children}
      </h2>
    ),
    cmd: ({ children }) => (
      <div className="border-deep-2 bg-deep-2/40 rounded-lg border px-4 py-2 text-wrap">
        <p className="text-sm">{children}</p>
      </div>
    ),

  },
};
