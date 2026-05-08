"use client";

import { motion } from "framer-motion";
import { Award, Star, Heart } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="w-full py-24 md:py-32 px-6 md:px-12 bg-[var(--color-dark-secondary)] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 md:gap-24">
        
        {/* Left Side - Portrait */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full lg:w-1/2 relative"
        >
          {/* Floating background glow */}
          <div className="absolute -inset-4 bg-[var(--color-gold-primary)]/10 blur-3xl rounded-full" />
          
          <div className="relative aspect-[3/4] md:aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none border border-white/10 p-2 neumorphic-flat">
            {/* The actual image */}
            <img 
              src="/bridal_portrait.png" 
              alt="Bridal Portrait"
              className="w-full h-full object-cover"
            />
            
            {/* Experience Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 md:-right-12 w-32 h-32 rounded-full bg-[var(--color-dark-primary)] border border-[var(--color-gold-primary)] flex flex-col items-center justify-center shadow-2xl z-10"
            >
              <span className="font-serif text-4xl text-[var(--color-gold-primary)]">8+</span>
              <span className="text-xs text-[var(--color-nude-secondary)] uppercase tracking-widest text-center px-4 mt-1">
                Years Exp.
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Content */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="w-full lg:w-1/2 flex flex-col"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-[var(--color-gold-primary)]" />
            <span className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm">
              The Artist
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-8">
            Elevating Natural Beauty into Art.
          </h2>
          
          <p className="text-[var(--color-nude-primary)] opacity-80 text-lg mb-6 leading-relaxed">
            I believe makeup is not about hiding, but about revealing the most radiant version of yourself. My signature style is rooted in flawless, glowing skin and bespoke color harmonies that feel luxurious and weightless.
          </p>
          
          <p className="text-[var(--color-nude-primary)] opacity-80 text-lg mb-12 leading-relaxed">
            From Vogue editorial campaigns to exclusive luxury bridal parties, I craft experiences that make you feel truly unforgettable on your most important days.
          </p>
          
          {/* Badges/Awards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Star, title: "Vogue Featured", desc: "Editorial 2024" },
              { icon: Award, title: "Master Class", desc: "Certified 2022" },
              { icon: Heart, title: "Bridal Choice", desc: "Award Winner" },
            ].map((badge, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.2 }}
                className="flex flex-col gap-2"
              >
                <badge.icon className="text-[var(--color-gold-primary)] mb-2" size={28} strokeWidth={1.5} />
                <h4 className="text-white font-serif text-xl">{badge.title}</h4>
                <p className="text-[var(--color-nude-secondary)] opacity-60 text-sm tracking-wide uppercase">
                  {badge.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
