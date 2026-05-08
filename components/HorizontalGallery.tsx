"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const galleryItems = [
  { category: "Bridal Signature", look: "Morning Glory" },
  { category: "Reception Glam", look: "Midnight Gold" },
  { category: "Editorial", look: "Vogue 2024" },
  { category: "Traditional", look: "Heritage Red" },
  { category: "Pre-Wedding", look: "Soft Romance" },
  { category: "Celebrity", look: "Red Carpet" },
  { category: "Sangeet", look: "Vibrant Beats" },
  { category: "Haldi", look: "Sun-kissed Glow" },
];

export default function HorizontalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const scrollWrapper = scrollWrapperRef.current;

    if (!container || !scrollWrapper) return;

    // Calculate the total width to scroll
    const getScrollAmount = () => {
      let scrollWidth = scrollWrapper.scrollWidth;
      return -(scrollWidth - window.innerWidth);
    };

    const tween = gsap.to(scrollWrapper, {
      x: getScrollAmount,
      ease: "none",
    });

    ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: () => `+=${getScrollAmount() * -1}`,
      pin: true,
      animation: tween,
      scrub: 1,
      invalidateOnRefresh: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="h-screen w-full bg-[var(--color-dark-primary)] overflow-hidden relative border-y border-white/5">
      <div className="absolute top-12 left-6 md:left-12 z-10 pointer-events-none">
        <h2 className="font-serif text-3xl md:text-5xl text-white">Portfolio Highlights</h2>
        <p className="text-[var(--color-gold-primary)] tracking-widest uppercase text-sm mt-2">Scroll to explore</p>
      </div>

      <div ref={scrollWrapperRef} className="h-full flex items-center pt-24 pb-12 px-6 md:px-12 w-max gap-8 md:gap-16">
        {galleryItems.map((item, index) => (
          <div 
            key={index} 
            className="group relative w-[80vw] md:w-[60vw] lg:w-[45vw] h-[60vh] md:h-[70vh] shrink-0 cursor-pointer overflow-hidden neumorphic-flat p-2"
          >
            {/* Image */}
            <img 
              src={
                index === 0 ? "/gallery/work_1.png" : // Girl in pink/red
                index === 2 ? "/gallery/work_3.png" : // Girl in yellow
                item.category.includes("Bridal") ? "/gallery/work_2.png" :
                item.category === "Traditional" ? "/gallery/work_3.png" :
                item.category === "Editorial" ? "/gallery/work_1.png" :
                item.category === "Sangeet" ? "/gallery/work_4.png" :
                item.category === "Mehndi" ? "/gallery/work_5.png" :
                `/gallery/work_${(index % 5) + 1}.png`
              } 
              alt={item.look} 
              className="absolute inset-0 w-full h-full object-cover object-center grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-105"
            />
            {/* Number indicator */}
            <div className="absolute top-6 left-6 font-serif text-3xl text-white/30 group-hover:text-[var(--color-gold-primary)] transition-colors duration-500 z-20">
              0{index + 1}
            </div>

            {/* Hover Content Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-primary)]/90 via-[var(--color-dark-primary)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 z-20">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500"
              >
                <span className="text-[var(--color-gold-primary)] tracking-[0.2em] uppercase text-xs mb-2 block">
                  {item.category}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-white">
                  {item.look}
                </h3>
              </motion.div>
            </div>
            
            {/* Subtle glow border on hover */}
            <div className="absolute inset-0 border border-[var(--color-gold-primary)]/0 group-hover:border-[var(--color-gold-primary)]/30 transition-colors duration-500 z-30 pointer-events-none" />
          </div>
        ))}
        
        {/* End spacing */}
        <div className="w-[10vw] shrink-0" />
      </div>
    </section>
  );
}
