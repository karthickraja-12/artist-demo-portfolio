"use client";

import { motion } from "framer-motion";
import { Sparkles, Crown, Camera, Star, Gem } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Crown,
    title: "Bridal Signature",
    desc: "Flawless, long-lasting glamour for your big day.",
  },
  {
    icon: Sparkles,
    title: "Reception Styling",
    desc: "Bold and elegant looks for the evening.",
  },
  {
    icon: Camera,
    title: "Fashion Editorial",
    desc: "Avant-garde and creative makeup for shoots.",
  },
  {
    icon: Star,
    title: "Celebrity Glam",
    desc: "Red-carpet ready perfection.",
  },
  {
    icon: Gem,
    title: "Traditional Heritage",
    desc: "Classic elegance honoring cultural roots.",
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full py-24 bg-[var(--color-dark-primary)] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm mb-4"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl text-white mb-6"
          >
            Signature Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-[var(--color-nude-primary)] opacity-70 max-w-2xl mx-auto text-lg"
          >
            Discover our range of premium artistry services, curated to bring out your inner radiance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link href="/book">
                <div className="h-full group relative flex flex-col items-center text-center p-8 neumorphic-flat border border-white/5 rounded-none transition-all duration-500 ease-out hover:scale-[1.04] hover:bg-[#1a1a1a] gold-glow-hover hover:border-[var(--color-gold-primary)]/50 cursor-pointer overflow-hidden">
                  
                  {/* Hover background gradient sweep */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-gold-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="w-16 h-16 rounded-full bg-[var(--color-dark-primary)] border border-white/10 flex items-center justify-center mb-6 text-[var(--color-gold-primary)] group-hover:border-[var(--color-gold-primary)]/50 group-hover:scale-110 transition-all duration-300">
                    <service.icon size={28} strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="font-serif text-xl text-white mb-3 group-hover:text-[var(--color-gold-primary)] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-[var(--color-nude-secondary)] opacity-70 text-sm leading-relaxed relative z-10">
                    {service.desc}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
