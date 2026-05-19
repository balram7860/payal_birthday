"use client";

import { useState } from "react";

import IntroScreen from "@/components/IntroScreen";
import HeroSection from "@/components/HeroSection";
import Gallery from "@/components/Gallery";
import TimelineEvents from "@/components/TimelineEvents";
import LetterSection from "@/components/LetterSection";
import SurpriseSection from "@/components/SurpriseSection";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && (
        <IntroScreen onEnter={() => setEntered(true)} />
      )}

      {entered && (
        <main className="bg-black overflow-hidden">

          <HeroSection />

          <Gallery />

          <TimelineEvents />

          <LetterSection />

          <SurpriseSection />

        </main>
      )}
    </>
  );
}