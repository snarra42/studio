import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import HorizontalParallax from "@/components/Gallery/HorizontalParallax";
import Packages from "@/components/Sections/Packages";
import Themes from "@/components/Sections/Themes";
import { Maternity, Newborn } from "@/components/Sections/MaternityNewborn";
import { InstagramReels, Testimonials } from "@/components/Sections/SocialTestimonials";
import { Contact, Footer } from "@/components/Sections/ContactFooter";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <HorizontalParallax />
      <Packages />
      <Themes />
      <Maternity />
      <InstagramReels />
      <Newborn />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
