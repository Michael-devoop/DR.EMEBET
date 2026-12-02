"use client";

import { useRef } from "react";
import { About } from "./about";
import { Compare } from "./compare";
import { Cta } from "./cta";
import { Doctors } from "./doctors";
import { Fab } from "./fab";
import { Faq } from "./faq";
import { Footer } from "./footer";
import { Header } from "./header";
import { Hero } from "./hero";
import { Locations } from "./locations";
import { Marquee } from "./marquee";
import { Services } from "./services";
import { VideoFlight } from "./video";
import { Cursor } from "./ui";

export function Landing() {
  const heroSlot = useRef<HTMLDivElement | null>(null);
  const aboutSlot = useRef<HTMLDivElement | null>(null);
  const aboutSection = useRef<HTMLElement | null>(null);

  return (
    <>
      <Header />
      <main>
        <Hero videoSlotRef={heroSlot} />
        <About sectionRef={aboutSection} videoSlotRef={aboutSlot} />
        <Marquee />
        <Services />
        <Doctors />
        <Compare />
        <Faq />
        <Cta />
        <Locations />
      </main>
      <Footer />
      <Fab />
      <VideoFlight
        heroSlot={heroSlot}
        aboutSlot={aboutSlot}
        aboutSection={aboutSection}
      />
      <Cursor />
    </>
  );
}
