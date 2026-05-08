"use client";

import { motion } from "framer-motion";

export default function ScrollMarquee() {
  const text = "GET IN TOUCH • ".repeat(10); // Repeat enough to fill the screen twice
  
  return (
    <div className="w-full bg-[var(--color-dark-secondary)] border-y border-[var(--color-gold-primary)]/20 py-4 overflow-hidden relative flex">
      <motion.div
        className="whitespace-nowrap flex"
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 15,
        }}
      >
        <span className="font-serif text-3xl md:text-5xl text-[var(--color-gold-primary)] opacity-80 tracking-widest px-4">
          {text}
        </span>
        <span className="font-serif text-3xl md:text-5xl text-[var(--color-gold-primary)] opacity-80 tracking-widest px-4">
          {text}
        </span>
      </motion.div>
    </div>
  );
}
