// app/page.tsx
import PageIntro from "@/app/components/PageIntro";
import { ScrollProgressBar } from "@/app/components/MotionSystem";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Overview from "./components/Overview";
import Highlights from "./components/Highlights";
import Pricing from "./components/Pricing";
import FloorPlans from "./components/FloorPlans";
import Amenities from "./components/Amenities";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-canvas text-ink">
      <PageIntro />
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <Overview/>
      <Highlights/>
      <Pricing/>
      <FloorPlans/>
      <Amenities/>
      <Location/>
      <Footer/>
    </main>
  );
}