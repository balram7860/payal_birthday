"use client";

import { useState } from "react";
import Confetti from "react-confetti";
import { motion } from "framer-motion";

export default function SurpriseSection() {
  const [showSurprise, setShowSurprise] = useState(false);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 relative overflow-hidden">

      {showSurprise && <Confetti />}

      {!showSurprise ? (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowSurprise(true)}
          className="bg-pink-500 hover:bg-pink-600 px-10 py-5 rounded-full text-2xl font-bold shadow-2xl"
        >
          Click For Final Surprise 🎁
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center z-10"
        >

          <h1 className="text-6xl md:text-7xl font-bold text-pink-400 mb-10">
            Happy Birthday Payal 🎂✨
          </h1>

          <p className="text-2xl md:text-3xl max-w-3xl leading-relaxed text-gray-200">
            Thank you for being part of my journey ❤️
            <br /><br />
            May your smile always stay bright,
            your dreams keep growing,
            and your life remain full of happiness and success ✨
          </p>

          <div className="text-7xl mt-10 animate-bounce">
            🎉🎂💖✨🥳
          </div>

        </motion.div>
      )}

    </section>
  );
}



