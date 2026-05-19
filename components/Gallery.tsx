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
    <section className="bg-gradient-to-b from-black to-gray-900 text-white py-20 px-6">

      <h2 className="text-6xl font-bold text-center mb-20">
        Beautiful Memories ❤️
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {images.map((img, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-3xl shadow-2xl"
          >

            <Image
              src={img}
              alt="memory"
              width={700}
              height={700}
              className="w-full h-[500px] object-cover object-top hover:scale-110 transition duration-700"
            />

          </motion.div>
        ))}

      </div>

    </section>
  );
}