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


// export default function Home() {
//   return (

//     <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

//       <div className="max-w-4xl text-center">

//         {/* Main Warning */}
//         <h1 className="text-5xl md:text-8xl font-black text-pink-500 mb-12 leading-tight">
//           Access Restricted 🔒
//         </h1>

//         {/* Owner Name */}
//         <h2 className="text-3xl md:text-5xl font-bold text-white mb-10">
//           To Access This Website
//           <br />

//           Please Contact
//           <br />

//           <span className="text-pink-500">
//             Balram Gupta
//           </span>
//         </h2>

//         {/* Description */}
//         <p className="text-gray-300 text-lg md:text-2xl leading-10">

//           This private memory collection is currently unavailable.
//           <br /><br />

//           Due to privacy, personal boundaries,
//           and respectful usage policies,
//           access to this project has been restricted.
//           <br /><br />

//           Redistribution, screenshots,
//           public sharing, or misuse of the content
//           without permission is respectfully discouraged.
//           <br /><br />

//           Some memories are valuable
//           because they remain personal ✨

//         </p>

//         {/* Footer */}
//         <p className="text-pink-500 uppercase tracking-[4px] text-sm md:text-base mt-16">
//           Please Message Or Contact The Admin
//           <br />
//           To Revisit This Project
//         </p>

//       </div>

//     </main>

//   );
// }