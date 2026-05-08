"use client";

import { useState, useRef, MouseEvent, TouchEvent, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (clientX: number) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    
    setSliderPosition(percent);
  };

  const onMouseDown = (e: MouseEvent) => {
    setIsDragging(true);
    handleDrag(e.clientX);
  };

  const onTouchStart = (e: TouchEvent) => {
    setIsDragging(true);
    handleDrag(e.touches[0].clientX);
  };

  useEffect(() => {
    const onMouseMove = (e: globalThis.MouseEvent) => {
      if (isDragging) handleDrag(e.clientX);
    };
    
    const onTouchMove = (e: globalThis.TouchEvent) => {
      if (isDragging) handleDrag(e.touches[0].clientX);
    };
    
    const onDragEnd = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("mouseup", onDragEnd);
      window.addEventListener("touchend", onDragEnd);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", onDragEnd);
      window.removeEventListener("touchend", onDragEnd);
    };
  }, [isDragging]);

  return (
    <section className="w-full py-24 bg-[var(--color-dark-primary)]">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm mb-4 block">
            The Transformation
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
            Before & After
          </h2>
          <p className="text-[var(--color-nude-primary)] opacity-70 max-w-2xl mx-auto">
            Drag to compare and experience the magic of professional artistry.
          </p>
        </div>

        <div className="relative w-full max-w-lg mx-auto aspect-[3/4] overflow-hidden select-none shadow-2xl border border-[var(--color-gold-primary)]/20"
          ref={containerRef}
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
        >
          {/* Before Image (Background) */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <img 
              src="/before_real.png" 
              alt="Before Makeup" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
            <span className="font-serif text-[var(--color-nude-secondary)]/80 tracking-widest uppercase text-xl md:text-2xl absolute right-8 top-8 z-10">
              Before
            </span>
          </div>

          {/* After Image (Clipped overlay) */}
          <div 
            className="absolute inset-0 border-r-2 border-[var(--color-gold-primary)] overflow-hidden pointer-events-none select-none z-20"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img 
              src="/after_real.png" 
              alt="After Makeup" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/5" />
            <span className="font-serif text-[var(--color-gold-primary)] tracking-widest uppercase text-xl md:text-2xl absolute left-8 top-8 z-30">
              After
            </span>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 cursor-ew-resize flex items-center justify-center z-20"
            style={{ left: `calc(${sliderPosition}% - 2px)` }}
          >
            <div className="w-1 h-full bg-[var(--color-gold-primary)] shadow-[0_0_15px_rgba(201,169,110,0.5)]" />
            <motion.div 
              animate={{ 
                boxShadow: isDragging 
                  ? "0 0 25px 10px rgba(201, 169, 110, 0.6)" 
                  : "0 0 15px rgba(201, 169, 110, 0.3)",
                scale: isDragging ? 1.1 : [1, 1.05, 1]
              }}
              transition={isDragging ? { duration: 0.2 } : { duration: 2, repeat: Infinity }}
              className="w-14 h-14 rounded-full bg-[var(--color-dark-primary)] border-2 border-[var(--color-gold-primary)] flex items-center justify-center text-[var(--color-gold-primary)] shadow-[0_0_20px_rgba(201,169,110,0.5)] z-30"
            >
              <ChevronsLeftRight size={28} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
