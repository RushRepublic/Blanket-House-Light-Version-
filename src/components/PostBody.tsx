// The story text. It was cleaned (only safe tags kept, images only from our own uploads) when the post
// was saved, so it can be shown as it is.
export default function PostBody({ html }: { html: string }) {
  return <div className="bp" dangerouslySetInnerHTML={{ __html: html }} />;
}
