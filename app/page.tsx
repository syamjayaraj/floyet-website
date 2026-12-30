import { Metadata } from "next";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
import ProductCarousel from "./components/ProductCarousel";
import GymTieSpotlight from "./components/GymTieSpotlight";
import Process from "./components/Process";
import AboutTrust from "./components/AboutTrust";
import Contact from "./components/Contact";

export const metadata: Metadata = {
  title: "Floyet - Focused Digital Products",
  description:
    "Floyet Labs builds focused software across fitness, education, healthcare, service businesses, food, temples, finance, and retail — GymTie, ClassTie, Livonomi, YoungMenu, DevaPatha, ServTie, CureTie, and Onebest.",
};

export default function Home() {
  return (
    <main id="main-content" className="home-page fx-page">
      <Hero />
      <Approach />
      <ProductCarousel />
      <GymTieSpotlight />
      <Process />
      <AboutTrust />
      <Contact />
    </main>
  );
}
