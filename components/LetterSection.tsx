"use client";

import { motion } from "framer-motion";

export default function LetterSection() {
  return (
    <section className="bg-black text-white py-28 px-6">

      <motion.div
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
        className="max-w-4xl mx-auto bg-[#111] rounded-[40px] p-10 md:p-16 shadow-2xl border border-white/10"
      >

        <h2 className="text-4xl md:text-6xl font-black mb-10 text-pink-500">
          A Special Message 💖
        </h2>

        <div className="space-y-6 text-gray-300 text-lg leading-[2]">

          <p>
            Dear Payal,
          </p>

          <p>
            Life gives us many memories, but only a few people quietly become part of those memories forever.
          </p>

          <p>
            Meeting you during our BCA journey at PSIT after the section reshuffle became one of those moments life slowly made special over time.
          </p>

          <p>
            From classes and assignments to random conversations, college events, and unforgettable days, many ordinary moments slowly turned into memorable ones.
          </p>

          <p>
            Seeing you begin your professional journey at AML RightSource genuinely feels inspiring and makes me happy.
          </p>

          <p>
            No matter how busy life becomes, some friendships always stay valuable.
          </p>

          <p>
            On your birthday, I simply want to say thank you for being part of this journey and these memories.
          </p>

          <p>
            May your life always be filled with happiness, success, peace, beautiful moments, and countless reasons to smile ✨
          </p>

          <p>
            Happy Birthday once again 🎂
          </p>

          <p className="pt-6 text-pink-500 font-semibold">
            — Balram Gupta
          </p>

        </div>

      </motion.div>

    </section>
  );
}