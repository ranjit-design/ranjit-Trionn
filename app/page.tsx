import PageLoader from "@/components/PageLoader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Clients from "@/components/Clients";
import TextMarquee from "@/components/TextMarquee";
import Dribbble from "@/components/Dribbble";
import Social from "@/components/Social";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SmokeCursor from "@/components/SmokeCursor";
import RotatingBadge from "@/components/RotatingBadge";

export default function Home() {
  return (
    <main className="relative">
      <CustomCursor />
      <SmokeCursor />
      <PageLoader />
      <Header />
      <Hero />
      <Works />
      <About />
      <Achievements />
      <Clients />
      <TextMarquee />
      <Dribbble />
      <Social />
      <Footer />
    </main>
  );
}
