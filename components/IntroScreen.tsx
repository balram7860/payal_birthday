"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  onEnter: () => void;
};

export default function IntroScreen({ onEnter }: Props) {
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (!started) return;

    if (count === 0) {
      onEnter();
      return;
    }

    const timer = setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [started, count, onEnter]);

  return (
    <AnimatePresence>

      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="fixed inset-0 bg-black z-[9999] overflow-hidden"
      >

        {/* Background Glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

          <div className="w-[320px] h-[320px] md:w-[450px] md:h-[450px] bg-pink-500/20 blur-[120px] rounded-full"></div>

        </div>

        {/* Floating Emojis */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">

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
                duration: 10 + index * 2,
                delay: index,
              }}
              className="absolute text-2xl sm:text-3xl"
              style={{
                left: `${10 + index * 20}%`,
              }}
            >
              {emoji}
            </motion.div>
          ))}

        </div>

        {/* Main Content */}
        <div className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-6 -mt-10">

          {!started ? (
            <>

              {/* Heading */}
              <motion.h1
                initial={{
                  opacity: 0,
                  y: -20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                }}
                className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight"
              >
                Happy Birthday
                <br />

                <span className="text-pink-500">
                  Payal ✨
                </span>
              </motion.h1>

              {/* Subtitle */}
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
                className="text-gray-300 text-sm sm:text-lg md:text-2xl mt-6 leading-relaxed"
              >
                Some people quietly become
                <br />
                an unforgettable part of our journey 💫
              </motion.p>

              {/* Small Text */}
              <p className="text-gray-500 text-[10px] sm:text-sm tracking-[3px] uppercase mt-5">
                Memories, Moments & A Beautiful Journey ✨
              </p>

              {/* Button */}
              <button
                onClick={() => setStarted(true)}
                className="mt-10 px-8 py-4 bg-pink-500 hover:bg-pink-600 rounded-full text-white text-base sm:text-lg font-bold shadow-[0_0_40px_rgba(236,72,153,0.5)] active:scale-95 transition"
              >
                Open Beautiful Memories ✨
              </button>

            </>
          ) : (
            <div className="flex flex-col items-center justify-center">

              <p className="text-gray-300 text-lg mb-8">
                Opening Beautiful Memories ✨
              </p>

              <motion.h1
                key={count}
                initial={{
                  scale: 0.5,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="text-7xl md:text-9xl font-black text-pink-500"
              >
                {count}
              </motion.h1>

            </div>
          )}

        </div>

      </motion.div>

    </AnimatePresence>
  );
}