"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const events = [
  {
    date: "5–6 April 2024",
    title: "PSIT Annual Fest — Ignita 2K24 🎉",
    folder: "ignita2k24",
    type: "jpg",
  },

  {
    date: "18 March 2025",
    title: "College Memories & Campus Moments 📸",
    folder: "btech-ground",
    type: "jpeg",
  },

  {
    date: "28–29 March 2025",
    title: "PSIT Annual Fest — Ignita 2K25 🎊",
    folder: "ignita2k25",
    type: "jpeg",
  },

  {
    date: "2025",
    title: "Wedding Ceremony Memories ✨",
    folder: "marriges",
    type: "jpg",
  },

  {
    date: "25 April 2025",
    title: "Last Academic Day — Scribble Day ✍️",
    folder: "scribble-day",
    type: "jpeg",
  },

  {
    date: "24 May 2025",
    title: "Felicitation Ceremony 🎓",
    folder: "felicitation",
    type: "jpeg",
  },

  {
    date: "2025",
    title: "Campus Memories & Photoshoot Moments 📸",
    folder: "birthday",
    type: "jpeg",
  },

  {
    date: "August 2025",
    title: "AML RightSource Journey 💼",
    folder: "aml-office",
    type: "jpeg",
  },

  {
    date: "2025",
    title: "Dandiya Night ✨",
    folder: "dandiya",
    type: "jpeg",
  },

  {
    date: "2025",
    title: "India Gate Memories — New Delhi 🌆",
    folder: "india-gate",
    type: "jpeg",
  },
];

export default function TimelineEvents() {
  return (
    <section className="bg-black text-white py-20 px-4 md:px-10">

      <div className="text-center mb-20">

        <h1 className="text-5xl md:text-7xl font-black mb-5">
          Beautiful Journey ❤️
        </h1>

        <p className="text-gray-400 text-lg">
          Memories from PSIT, friendships and unforgettable moments ✨
        </p>

      </div>

      <div className="space-y-20">

        {events.map((event, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >

            {/* LEFT */}
            <div className="lg:col-span-4 lg:sticky top-24">

              <p className="text-pink-500 uppercase tracking-[5px] mb-4 text-sm">
                {event.date}
              </p>

              <h2 className="text-4xl md:text-5xl font-black leading-tight">
                {event.title}
              </h2>

            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8">

              <div className="columns-2 gap-3 space-y-3">

                {[1, 2, 3, 4].map((num) => (
                  <motion.div
                    key={num}
                    whileHover={{
                      scale: 1.02,
                    }}
                    className="mb-3 overflow-hidden rounded-3xl shadow-2xl break-inside-avoid"
                  >

                    <Image
                      src={`/images/${event.folder}/p${num}.${event.type}`}
                      alt={event.title}
                      width={1000}
                      height={1000}
                      className="w-full h-[280px] object-cover object-top hover:scale-105 transition duration-700"
                    />

                  </motion.div>
                ))}

              </div>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}