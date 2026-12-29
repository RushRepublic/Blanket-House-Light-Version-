import Link from "next/link";
import { experiences } from "@/content/site";
import ExperienceRow from "../ExperienceRow";

// Row of tall photo cards rising from the bottom edge, under a centred heading on a solid ground.
// The row itself (hover-open cards, mobile looping carousel) lives in ExperienceRow so the resort
// Activities pages can use exactly the same one.
export default function Experiences() {
  return (
    <ExperienceRow
      id="experiences"
      eyebrow="Experiences"
      title={<>From dawn to dusk <em>at Blanket</em></>}
      lede="Spend your hours exploring soil, spice, forest, and open sky."
      footer={<Link href="/experiences" className="text-link text-link--light">View all experiences</Link>}
      cards={experiences.map((e) => ({
        title: e.title,
        text: e.text,
        image: e.image,
        alt: e.alt,
        focus: e.focus,
        tags: e.tags,
        href: e.slug ? `/experiences/${e.slug}` : "/experiences",
      }))}
    />
  );
}
