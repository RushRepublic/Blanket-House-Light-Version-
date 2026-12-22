import Header from "@/components/Header";
import ScrollEffects from "@/components/ScrollEffects";
import MistLayer from "@/components/MistLayer";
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
// import Reviews from "@/components/sections/Reviews"; // hidden until the client supplies the review details
import Footer from "@/components/sections/Footer";

// The homepage is fully pre-rendered on the server: every heading, paragraph, link and image
// is in the HTML that Google receives. Animation only runs after the page has loaded.
export default function Home() {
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
        {/* <Reviews /> hidden until the client supplies the review details */}
        <Journal />
      </main>
      <Footer />

      <MistLayer />
      <Fireflies />
      <ScrollEffects />
    </>
  );
}
