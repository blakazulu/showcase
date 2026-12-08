import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import Capabilities from "@/components/Capabilities";
import HomeFilter from "@/components/HomeFilter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar isHome />
      <main id="main-content">
        <Hero />
        <FeaturedWork />
        <Capabilities />
        <HomeFilter />
      </main>
      <Footer />
    </>
  );
}
