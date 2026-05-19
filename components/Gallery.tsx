"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/images/top4/p1.jpeg",
  "/images/top4/p2.jpeg",
  "/images/top4/p3.jpeg",
  "/images/top4/p4.jpeg",
];

export default function Gallery() {
  return (
    <section className="bg-black text-white py-24 px-4 md:px-10">

      {/* Heading */}
      <div className="text-center mb-16">

        <motion.h1
          initial={{
            opacity: 0,
            y: -30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-5xl md:text-7xl font-black"
        >
          My Favorite 4 Pictures Of You ✨
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          transition={{
            delay: 0.3,
          }}
          className="text-gray-400 mt-5 text-lg"
        >
          Some moments always stay special 📸
        </motion.p>

      </div>

      {/* Images */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">

        {images.map((src, index) => (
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
              duration: 0.6,
              delay: index * 0.2,
            }}
            whileHover={{
              scale: 1.03,
            }}
            className="overflow-hidden rounded-3xl shadow-2xl"
          >

            <Image
              src={src}
              alt={`Memory ${index + 1}`}
              width={1000}
              height={1000}
              className="w-full h-[260px] md:h-[420px] object-cover object-top hover:scale-105 transition duration-700"
            />

          </motion.div>
        ))}

      </div>

    </section>
  );
}