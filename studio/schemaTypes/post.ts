import { defineArrayMember, defineField, defineType } from "sanity";

// One blog / journal post. Everything the client fills in on the "New Journal post" form.
export const post = defineType({
  name: "post",
  title: "Journal post",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO (Google)" },
  ],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", group: "content", validation: (r) => r.required().max(110) }),
    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      group: "content",
      description: "The page address: blanketresorts.com/blog/your-slug. Click Generate, then shorten it if you like.",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "content",
      options: { list: ["History", "Wildlife", "Nature", "Routing", "Food", "Wellness", "Culture", "Travel tips"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      group: "content",
      description: "Set a future date to schedule the post. It stays hidden until then.",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "cover",
      title: "Cover image",
      type: "image",
      group: "content",
      description: "Landscape photo, at least 1600 px wide. Drag the dot to the part of the photo that must never be cropped.",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the photo (for screen readers and Google)", type: "string", validation: (r) => r.required() })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "excerpt", title: "Short summary", type: "text", rows: 3, group: "content", description: "One or two sentences shown on the blog list and in Google.", validation: (r) => r.required().max(240) }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Sub-heading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullets", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [defineField({ name: "href", type: "url", title: "Web address", validation: (r) => r.uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }) })],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Describe the photo", type: "string", validation: (r) => r.required() }),
            defineField({ name: "caption", title: "Caption (optional)", type: "string" }),
          ],
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string", group: "seo", description: "Optional. Leave empty to use the post title. About 50 to 60 characters.", validation: (r) => r.max(70) }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 3, group: "seo", description: "Optional. Leave empty to use the short summary. About 140 to 160 characters.", validation: (r) => r.max(180) }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", subtitle: "category", media: "cover" },
  },
});
