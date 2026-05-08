"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import ParticleBackground from "./ParticleBackground";

const headlines = [
  "Beauty Crafted With Elegance",
  "Where Art Meets Glamour",
  "Transforming Confidence Into Beauty",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % headlines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0 opacity-40"
      >
        <img 
          src="/luxury_makeup_kit.png" 
          alt="Luxury Makeup Kit" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Particle Background */}
      <ParticleBackground />
      
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-dark-primary)]/60 via-transparent to-[var(--color-dark-primary)] z-10" />

      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[var(--color-gold-primary)] uppercase tracking-[0.3em] text-xs md:text-sm mb-6 font-medium"
        >
          Premium Makeup Artistry
        </motion.p>
        
        <div className="h-[120px] md:h-[160px] w-full flex items-center justify-center mb-8 relative">
          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="font-serif text-5xl md:text-7xl lg:text-8xl text-white tracking-wide leading-tight absolute w-full"
            >
              {headlines[index]}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-[var(--color-nude-primary)] text-base md:text-lg max-w-2xl mx-auto mb-12 opacity-80"
        >
          Specializing in luxury bridal, editorial, and red carpet looks tailored for your most unforgettable moments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link
            href="/book"
            className="px-8 py-4 bg-gradient-to-r from-[var(--color-gold-primary)] to-[var(--color-gold-secondary)] text-[var(--color-dark-primary)] font-medium tracking-widest uppercase text-sm hover:scale-105 transition-transform duration-300 w-full sm:w-auto neumorphic-convex border-none"
          >
            Book Now
          </Link>
          <Link
            href="/works"
            className="px-8 py-4 border border-[var(--color-gold-primary)] text-[var(--color-gold-primary)] font-medium tracking-widest uppercase text-sm hover:bg-[var(--color-gold-primary)]/10 transition-colors duration-300 w-full sm:w-auto neumorphic-flat"
          >
            Explore Works
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
