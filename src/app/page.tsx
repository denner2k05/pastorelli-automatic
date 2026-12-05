import { Catalog } from "@/components/catalog/Catalog";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ButtonFx, Cursor, MobileDock } from "@/components/layout/Overlays";
import { Community } from "@/components/sections/Community";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Lineup } from "@/components/sections/Lineup";
import { Manifesto } from "@/components/sections/Manifesto";
import { RideMode } from "@/components/sections/RideMode";
import { Ticker } from "@/components/sections/Ticker";
import { Workshop } from "@/components/sections/Workshop";
import { XRay } from "@/components/sections/XRay";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Ticker />
        <Manifesto />
        <RideMode />
        <XRay />
        <Lineup />
        <Catalog />
        <Journey />
        <Workshop />
        <Community />
        <Faq />
      </main>

      <Footer />

      <MobileDock />
      <Cursor />
      <ButtonFx />
    </>
  );
}
