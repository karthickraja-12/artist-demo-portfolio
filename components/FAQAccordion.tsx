"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do you offer makeup trials before booking?",
    answer: "Yes, I highly recommend a trial session. It allows us to discuss your vision, test different looks, and ensure your skin reacts well to the premium products I use. Trials are held at my studio.",
  },
  {
    question: "What brands of makeup do you use?",
    answer: "I exclusively use luxury and professional-grade products designed for longevity and HD photography. My kit includes brands like Charlotte Tilbury, NARS, Dior Beauty, Pat McGrath, and Armani Beauty.",
  },
  {
    question: "Are you available for destination weddings?",
    answer: "Absolutely. I regularly travel for destination weddings across the country and internationally. Travel and accommodation fees are calculated separately based on the location.",
  },
  {
    question: "How long does bridal makeup take?",
    answer: "For the bride, I allocate 2.5 to 3 hours for complete hair, makeup, and draping. This ensures a relaxed, stress-free experience with meticulous attention to detail.",
  },
  {
    question: "Do you accommodate large bridal parties?",
    answer: "Yes, for larger parties I bring along my team of highly skilled senior artists who have been trained in my signature style, ensuring everyone looks cohesive and flawless.",
  },
  {
    question: "How far in advance should I book?",
    answer: "For peak wedding seasons, I recommend booking 6 to 9 months in advance. Dates fill up quickly, and a signed contract with a retainer is required to secure your date.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-24 md:py-32 bg-[var(--color-dark-secondary)] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm mb-4 block">
            Details
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className={`border-b transition-colors duration-300 ${isOpen ? "border-[var(--color-gold-primary)]" : "border-white/10"}`}
              >
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                >
                  <span className={`font-serif text-xl md:text-2xl pr-8 transition-colors ${isOpen ? "text-[var(--color-gold-primary)]" : "text-white group-hover:text-[var(--color-nude-primary)]"}`}>
                    {faq.question}
                  </span>
                  
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`shrink-0 ${isOpen ? "text-[var(--color-gold-primary)]" : "text-white/50 group-hover:text-white"}`}
                  >
                    {isOpen ? <Minus size={24} /> : <Plus size={24} />}
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-[var(--color-nude-secondary)] opacity-80 leading-relaxed text-lg">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
