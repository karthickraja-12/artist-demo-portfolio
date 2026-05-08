"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Aanya Sharma",
    event: "Bridal Makeup",
    quote: "I felt like an absolute queen. The makeup was so natural yet glamorous, and it lasted through all the tears and dancing without a single touch-up needed.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    event: "Reception Styling",
    quote: "She perfectly understood my vision. The gold accents and the dramatic eyes were exactly what I wanted. True artistry and professionalism.",
    rating: 5,
  },
  {
    name: "Sarah Miller",
    event: "Editorial Shoot",
    quote: "Her understanding of lighting and skin tones is unmatched. The photos came out looking flawless before any retouching. A dream to work with.",
    rating: 5,
  },
  {
    name: "Meera Kapoor",
    event: "Sangeet Look",
    quote: "I received endless compliments. The makeup felt so lightweight, and the glow was unreal. Highly recommend for anyone wanting a luxurious experience.",
    rating: 5,
  },
];

export default function TestimonialCarousel() {
  // Simple CSS auto-scrolling with scroll-snap for a carousel
  return (
    <section className="w-full py-24 bg-[var(--color-dark-secondary)] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm mb-4 block"
        >
          Client Stories
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-serif text-4xl md:text-5xl text-white"
        >
          Words of Love
        </motion.h2>
      </div>

      {/* Carousel Container */}
      <div className="w-full flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-12 px-6 md:px-12 gap-6" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {/* We duplicate the array to allow for a pseudo-infinite scroll feel manually by user, 
            or we can just let them scroll normally. Framer motion marquee is also an option, 
            but standard CSS scroll snap is very native feeling. */}
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="snap-center shrink-0 w-[85vw] md:w-[400px] bg-[var(--color-dark-primary)] border border-white/5 p-8 relative flex flex-col"
          >
            <Quote className="absolute top-6 right-6 text-[var(--color-gold-primary)] opacity-20" size={48} />
            
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-[var(--color-gold-primary)] text-[var(--color-gold-primary)]" />
              ))}
            </div>
            
            <p className="text-[var(--color-nude-primary)] opacity-80 leading-relaxed mb-8 flex-grow text-lg font-serif italic">
              "{testimonial.quote}"
            </p>
            
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full placeholder-image shrink-0 border border-white/10" />
              <div>
                <h4 className="text-white font-medium tracking-wide">{testimonial.name}</h4>
                <p className="text-[var(--color-gold-primary)] text-xs uppercase tracking-wider mt-1">{testimonial.event}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
