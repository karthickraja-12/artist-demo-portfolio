"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const categories = ["All", "Bridal", "Reception", "Engagement", "Mehndi", "Party", "Editorial"];

// Generate mock masonry items with deterministic properties to avoid hydration mismatches
const generateItems = () => {
  const items = [];
  const heights = [300, 400, 500, 600];
  
  for (let i = 1; i <= 18; i++) {
    // Use index to pick category instead of Math.random()
    const catIndex = (i % (categories.length - 1)) + 1;
    const category = categories[catIndex];
    
    // Use real client provided images in a cycle
    const workImages = [
      "/gallery/work_1.png",
      "/gallery/work_2.png",
      "/gallery/work_3.png",
      "/gallery/work_4.png",
      "/gallery/work_5.png",
    ];
    let imageUrl = workImages[i % workImages.length];

    items.push({
      id: i,
      category: category,
      title: `${category} Portfolio Piece`,
      height: heights[i % heights.length],
      image: imageUrl,
      imageFilter: "",
      objectPosition: "center"
    });
  }
  return items;
};

const allItems = generateItems();

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === "All" 
    ? allItems 
    : allItems.filter(item => item.category === activeCategory);

  // Close lightbox on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft" && lightboxIndex !== null) handlePrev();
      if (e.key === "ArrowRight" && lightboxIndex !== null) handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [lightboxIndex]);

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="bg-[var(--color-dark-primary)] min-h-screen pt-24 pb-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 pt-12">
          <span className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm mb-4 block">
            Portfolio
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
            The Gallery
          </h1>
          <p className="text-[var(--color-nude-primary)] opacity-70 max-w-2xl mx-auto">
            A curated collection of my favorite looks. Filter by category to find your inspiration.
          </p>
        </div>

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

        {/* Masonry Grid with Framer Motion layout */}
        {/* CSS columns is tricky with Framer Motion layout animations. We will use a standard CSS Grid with span variations or just flex/grid.
            To achieve true masonry with AnimatePresence, we'll use CSS multi-column layout. */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="relative group cursor-pointer overflow-hidden break-inside-avoid rounded-sm border border-white/5"
                style={{ height: item.height }}
                onClick={() => setLightboxIndex(index)}
              >
                {/* Image or Placeholder */}
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    style={{ filter: item.imageFilter }}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out transform group-hover:scale-110 border-2 border-transparent group-hover:border-[var(--color-gold-primary)]/20"
                  />
                ) : (
                  <div className="absolute inset-0 placeholder-image grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-110" />
                )}
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-primary)]/90 via-[var(--color-dark-primary)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex flex-col justify-end p-6">
                  <motion.div
                    initial={{ y: 20 }}
                    whileInView={{ y: 0 }}
                    className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                  >
                    <span className="text-[var(--color-gold-primary)] tracking-[0.2em] uppercase text-xs mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-2xl text-white">
                      {item.title}
                    </h3>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center glassmorphism !bg-[var(--color-dark-primary)]/90 backdrop-blur-xl"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-50 text-white/50 hover:text-[var(--color-gold-primary)] transition-colors p-2"
            >
              <X size={32} />
            </button>

            {/* Navigation */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 z-50 text-white/50 hover:text-[var(--color-gold-primary)] transition-colors p-4 hidden md:block"
            >
              <ChevronLeft size={48} strokeWidth={1} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 z-50 text-white/50 hover:text-[var(--color-gold-primary)] transition-colors p-4 hidden md:block"
            >
              <ChevronRight size={48} strokeWidth={1} />
            </button>

            {/* Image Container */}
            <div className="relative w-full max-w-5xl px-6 h-[80vh] flex flex-col items-center justify-center">
              <motion.div 
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative w-full h-full neumorphic-flat p-2 shadow-2xl border border-white/10"
              >
                {filteredItems[lightboxIndex].image ? (
                  <img 
                    src={filteredItems[lightboxIndex].image} 
                    alt={filteredItems[lightboxIndex].title} 
                    style={{ filter: filteredItems[lightboxIndex].imageFilter }}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full placeholder-image" />
                )}
              </motion.div>
              
              <motion.div 
                key={`cap-${lightboxIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <h3 className="font-serif text-3xl text-white mb-2">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <span className="text-[var(--color-gold-primary)] uppercase tracking-widest text-sm">
                  {filteredItems[lightboxIndex].category}
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
