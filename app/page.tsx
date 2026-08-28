import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { FeaturedWork } from "@/components/FeaturedWork";
import { DesignArchive } from "@/components/DesignArchive";
import { WebExperiences } from "@/components/WebExperiences";
import { Achievements } from "@/components/Achievements";
import { SoftwareStack } from "@/components/SoftwareStack";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <FeaturedWork />
        <DesignArchive />
        <WebExperiences />
        <Achievements />
        <SoftwareStack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
