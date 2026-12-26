import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { imageUrl } from "@/lib/sanity";

// How each kind of block written in Sanity is shown on the site.
const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const dims = value.asset.metadata?.dimensions;
      const width = dims?.width ?? 1600;
      const height = dims?.height ?? 1000;
      return (
        <figure className="bp__figure">
          <Image
            src={imageUrl(value).width(1400).fit("max").auto("format").url()}
            alt={value.alt ?? ""}
            width={width}
            height={height}
            sizes="(max-width: 800px) 92vw, 760px"
            placeholder={value.asset.metadata?.lqip ? "blur" : "empty"}
            blurDataURL={value.asset.metadata?.lqip}
            quality={80}
          />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
  },
  marks: {
    link: ({ children, value }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export default function PostBody({ value }: { value: unknown[] }) {
  return (
    <div className="bp">
      <PortableText value={value as never} components={components} />
    </div>
  );
}
