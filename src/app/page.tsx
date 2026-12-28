import Header from "@/components/Header";
import ScrollEffects from "@/components/ScrollEffects";
import Fireflies from "@/components/Fireflies";
import StructuredData from "@/components/StructuredData";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Experiences from "@/components/sections/Experiences";
import Stays from "@/components/sections/Stays";
import Moments from "@/components/sections/Moments";
import Destinations from "@/components/sections/Destinations";
import Attractions from "@/components/sections/Attractions";
import Journal from "@/components/sections/Journal";
import Responsible from "@/components/sections/Responsible";
import TripAdvisorReviews from "@/components/sections/TripAdvisorReviews";
// import Reviews from "@/components/sections/Reviews"; // hidden until the client supplies the review details
import Footer from "@/components/sections/Footer";
import { getPublishedPosts } from "@backend/posts";

// Rebuilt at most once a minute, and straight away whenever a post is saved in the admin.
export const revalidate = 60;

// The homepage is fully pre-rendered on the server: every heading, paragraph, link and image
// is in the HTML that Google receives. Animation only runs after the page has loaded.
export default async function Home() {
  const latest = await getPublishedPosts(8);
  const journalPosts = latest.map((p) => ({
    id: String(p.id),
    category: p.category,
    title: p.title,
    href: `/blog/${p.slug}`,
    thumb: p.coverThumbUrl,
    thumbAlt: p.coverAlt || p.title,
  }));

  return (
    <>
      <StructuredData />
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Stays />
        <Experiences />
        <Moments />
        <Destinations />
        <Attractions />
        <Responsible />
        <TripAdvisorReviews />
        {/* <Reviews /> hidden until the client supplies the review details */}
        <Journal posts={journalPosts} />
      </main>
      <Footer />

      <Fireflies />
      <ScrollEffects />
    </>
  );
}
