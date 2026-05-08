"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative w-full py-32 overflow-hidden bg-[var(--color-dark-primary)] border-t border-white/5 flex items-center justify-center">
      
      {/* Animated gold shimmer background effect */}
      <motion.div 
        animate={{ 
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ 
          duration: 15, 
          ease: "linear", 
          repeat: Infinity 
        }}
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at center, var(--color-gold-primary) 0%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
      />
      
      <div className="absolute inset-0 bg-[var(--color-dark-primary)]/80" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-7xl text-white mb-8"
        >
          Your Dream Look Starts Here
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--color-nude-primary)] opacity-70 text-lg md:text-xl max-w-2xl mb-12"
        >
          Let's collaborate to create a breathtaking style that reflects your unique beauty and personality.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <Link
            href="/book"
            className="px-10 py-4 bg-[var(--color-gold-primary)] text-[var(--color-dark-primary)] font-medium tracking-widest uppercase text-sm hover:bg-[var(--color-gold-secondary)] transition-colors duration-300 w-full sm:w-auto shadow-[0_0_20px_rgba(201,169,110,0.3)] hover:shadow-[0_0_30px_rgba(201,169,110,0.5)]"
          >
            Book Session
          </Link>
          <Link
            href="/gallery"
            className="px-10 py-4 border border-[var(--color-nude-primary)] text-[var(--color-nude-primary)] font-medium tracking-widest uppercase text-sm hover:bg-white/5 transition-colors duration-300 w-full sm:w-auto"
          >
            View Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
