import { Navbar } from "@/components/Navbar";
import { FloatingTools } from "@/components/ui/FloatingTools";
import { ParallaxIntro } from "@/components/sections/ParallaxIntro";
import { AboutHero } from "@/components/sections/AboutHero";
import { Stats } from "@/components/sections/Stats";
import { Journey } from "@/components/sections/Journey";
import { Skills } from "@/components/sections/Skills";
import { Gallery } from "@/components/sections/Gallery";
import { MomentWall } from "@/components/sections/MomentWall";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <FloatingTools />
      <main>
        <ParallaxIntro />
        <AboutHero />
        <Stats />
        <Journey />
        <Skills />
        <Gallery />
        <MomentWall />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
