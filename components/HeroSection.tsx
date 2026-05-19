"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden px-6">

      {/* Background Glow */}
      <div className="absolute inset-0">

        <div className="absolute w-[500px] h-[500px] bg-pink-500/20 blur-[140px] rounded-full top-10 left-10"></div>

        <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[140px] rounded-full bottom-10 right-10"></div>

      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">

        {["✨", "📸", "🎉", "💫"].map((emoji, index) => (
          <motion.div
            key={index}
            initial={{
              y: 500,
              opacity: 0,
            }}
            animate={{
              y: -500,
              opacity: [0, 1, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 10 + index,
              delay: index,
            }}
            className="absolute text-5xl"
            style={{
              left: `${5 + index * 20}%`,
            }}
          >
            {emoji}
          </motion.div>
        ))}

      </div>

      {/* Main Content */}
      <div className="relative text-center z-10">

        <motion.h1
          initial={{
            opacity: 0,
            y: -50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="text-6xl md:text-8xl font-black text-white leading-tight"
        >
          Happy Birthday
          <br />

          <span className="text-pink-500">
            Payal Katiyar ✨
          </span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
          className="text-gray-300 text-xl md:text-2xl mt-8 leading-relaxed"
        >
          From PSIT memories to professional journeys,
          <br />
          some moments always stay special 💫
        </motion.p>

      </div>

    </section>
  );
}