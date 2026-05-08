"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import FinalCTA from "@/components/FinalCTA";

const categories = ["All", "Bridal Tips", "Skin Prep", "Trends", "Wedding Looks", "Behind the Scenes"];

const blogPosts = [
  {
    title: "Top Bridal Makeup Trends of 2026",
    category: "Trends",
    excerpt: "From glass skin to monochromatic blush, discover what modern brides are asking for this wedding season.",
    date: "May 12, 2026",
    delay: 0.1,
  },
  {
    title: "How to Prep Skin Before Makeup Day",
    category: "Skin Prep",
    excerpt: "The secret to flawless, long-lasting makeup isn't the foundation—it's the canvas. Here's your 4-week prep guide.",
    date: "April 28, 2026",
    delay: 0.2,
  },
  {
    title: "Mistakes Brides Should Avoid",
    category: "Bridal Tips",
    excerpt: "Avoid these common beauty pitfalls to ensure you look timeless and radiant in your wedding photos.",
    date: "April 15, 2026",
    delay: 0.3,
  },
  {
    title: "The Magic of Airbrush vs HD Makeup",
    category: "Bridal Tips",
    excerpt: "Confused about which technique to choose? We break down the differences, pros, and cons of both.",
    date: "March 30, 2026",
    delay: 0.4,
  },
  {
    title: "Behind the Scenes: Vogue India Cover",
    category: "Behind the Scenes",
    excerpt: "A glimpse into the chaos, creativity, and magic that goes into styling a luxury editorial cover shoot.",
    date: "March 10, 2026",
    delay: 0.5,
    image: "/editorial_makeup.png"
  },
  {
    title: "Building the Ultimate Touch-up Kit",
    category: "Wedding Looks",
    excerpt: "Everything you need to keep your makeup looking fresh from the first look to the final dance.",
    date: "February 22, 2026",
    delay: 0.6,
    image: "/luxury_makeup_kit.png"
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="bg-[var(--color-dark-primary)] min-h-screen pt-24">
      {/* Hero Banner */}
      <section className="w-full py-20 relative overflow-hidden flex flex-col items-center justify-center text-center px-6 border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-dark-secondary)] to-[var(--color-dark-primary)]" />
        
        {/* Subtle animated background shapes */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full border border-[var(--color-gold-primary)]/5 opacity-50 pointer-events-none"
        />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl text-white mb-6"
          >
            Beauty Stories & Makeup Insights
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-nude-primary)] opacity-70 text-lg mb-10"
          >
            Expert advice, trend reports, and behind-the-scenes looks into the world of luxury artistry.
          </motion.p>
          
          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative max-w-md mx-auto w-full group"
          >
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full bg-[var(--color-dark-secondary)] border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder-white/40 focus:outline-none focus:border-[var(--color-gold-primary)] transition-colors"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[var(--color-gold-primary)] transition-colors" size={20} />
          </motion.div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm tracking-wide transition-all duration-300 border
                ${activeCategory === cat 
                  ? "bg-[var(--color-gold-primary)] border-[var(--color-gold-primary)] text-[var(--color-dark-primary)] font-medium" 
                  : "bg-transparent border-white/10 text-[var(--color-nude-primary)] hover:border-[var(--color-gold-primary)]/50"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredPosts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link href="#" className="group block h-full bg-[var(--color-dark-secondary)] border border-white/5 overflow-hidden hover:border-[var(--color-gold-primary)]/30 transition-colors duration-300 flex flex-col hover:-translate-y-2">
                
                {/* Image Area */}
                <div className="relative aspect-[4/3] w-full overflow-hidden neumorphic-flat p-1">
                  {post.image ? (
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full placeholder-image grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-110" />
                  )}
                  
                  <div className="absolute top-4 left-4 z-10 bg-[var(--color-dark-primary)]/80 backdrop-blur-md px-3 py-1 text-xs uppercase tracking-widest text-[var(--color-gold-primary)] border border-white/10">
                    {post.category}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-primary)]/50 to-transparent z-0" />
                </div>
                
                {/* Content Area */}
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-[var(--color-nude-secondary)] opacity-50 text-sm mb-3">
                    {post.date}
                  </span>
                  <h3 className="font-serif text-2xl text-white mb-4 group-hover:text-[var(--color-gold-primary)] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[var(--color-nude-primary)] opacity-70 text-sm leading-relaxed mb-6 flex-grow">
                    {post.excerpt}
                  </p>
                  <span className="text-[var(--color-gold-primary)] text-sm tracking-widest uppercase font-medium group-hover:underline underline-offset-4 decoration-1">
                    Read More &rarr;
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      
      <FinalCTA />
    </div>
  );
}
