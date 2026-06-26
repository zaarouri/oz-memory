import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ExternalLinks } from "@/components/ExternalLinks";
import { Facilities } from "@/components/Facilities";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Goals } from "@/components/Goals";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Facilities />
        <Goals />
        <Gallery />
        <ExternalLinks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
