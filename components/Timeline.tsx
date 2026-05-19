"use client";

import { motion } from "framer-motion";

const memories = [
  {
    year: "2022",
    title: "First Meeting 🤝",
    description:
      "We met during BCA after the section reshuffle at PSIT.",
  },
  {
    year: "2023",
    title: "College Memories 📚",
    description:
      "Assignments, classes, fun moments, and unforgettable memories together.",
  },
  {
    year: "2024",
    title: "Growing Friendship ✨",
    description:
      "From classmates to truly special friends.",
  },
  {
    year: "2025",
    title: "New Journey 🚀",
    description:
      "You started your professional journey at AML RightSource in Noida.",
  },
];

export default function Timeline() {
  return (
    <section className="bg-gradient-to-b from-black to-gray-900 text-white py-20 px-6">

      <h2 className="text-5xl font-bold text-center mb-20">
        Our Journey ❤️
      </h2>

      <div className="max-w-4xl mx-auto relative border-l-4 border-pink-500">

        {memories.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 ml-10 relative"
          >

            <div className="absolute w-6 h-6 bg-pink-500 rounded-full -left-[52px] top-2"></div>

            <h3 className="text-3xl font-bold">
              {item.year} — {item.title}
            </h3>

            <p className="mt-4 text-gray-300 text-lg leading-relaxed">
              {item.description}
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}