import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Pillars } from "@/components/Pillars";
import { Think } from "@/components/Think";
import { Timeline } from "@/components/Timeline";
import { Work } from "@/components/Work";
import { marquee } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Marquee text={marquee.primary} />
        <Pillars />
        <Work />
        <Marquee text={marquee.secondary} dark />
        <Think />
        <Timeline />
      </main>
      <Footer />
    </>
  );
}
