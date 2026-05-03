import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Press from "@/components/Press";
import Services from "@/components/Services";
import Work from "@/components/Work";

const ticker = [
  "Y2K Wardrobe",
  "Editorial",
  "Music Video",
  "Brand Campaign",
  "Cape Town ↔ Paris ↔ NYC",
  "Available SS26",
  "Ladybugs On Set",
  "Cumulus + Chrome"
];

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee items={ticker} variant="ink" />
      <Work />
      <Marquee items={["★ now booking SS26 ★", "editorial", "music", "campaign", "press"]} variant="holo" reverse />
      <About />
      <Services />
      <Marquee items={["Press / Clients / Press / Clients"]} variant="chrome" />
      <Press />
      <Contact />
      <Footer />
    </main>
  );
}
