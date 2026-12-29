"use client";

import { usePathname } from "next/navigation";
import ScrollEffects from "@/components/ScrollEffects";

// Re-arms the scroll animations on every page of a resort. The resort layout stays mounted while
// visitors move between its pages, and the animations only look at the page that was showing when they started.
export default function PageEffects() {
  return <ScrollEffects key={usePathname()} />;
}
