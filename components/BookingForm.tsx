"use client";

import { useState, FormEvent, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Check, X } from "lucide-react";
import { useSearchParams } from "next/navigation";

const servicesList = [
  "Bridal Makeup", "Reception Makeup", "Pre Wedding Shoot", 
  "Groom Package", "Baby Shower", "Engagement", 
  "Mehndi", "Party Makeup", "Puberty Function", "Sangeet"
];

function BookingFormContent() {
  const searchParams = useSearchParams();
  const preSelectedPackage = searchParams.get("package");
  
  const [selectedServices, setSelectedServices] = useState<string[]>(
    preSelectedPackage ? [preSelectedPackage] : []
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Fire confetti
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#c9a96e', '#d4af7a', '#ffffff']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#c9a96e', '#d4af7a', '#ffffff']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
      
    }, 1500);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="w-full neumorphic-flat p-8 md:p-12 shadow-2xl relative z-10">
        <h3 className="font-serif text-3xl text-white mb-8 text-center">Consultation Request</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="text-[var(--color-nude-secondary)] text-sm tracking-wide uppercase">Full Name *</label>
            <input 
              required 
              type="text" 
              className="w-full neumorphic-inset p-3 text-white focus:outline-none focus:border-[var(--color-gold-primary)] transition-colors"
            />
          </div>
          
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-[var(--color-nude-secondary)] text-sm tracking-wide uppercase">Email Address *</label>
            <input 
              required 
              type="email" 
              className="w-full neumorphic-inset p-3 text-white focus:outline-none focus:border-[var(--color-gold-primary)] transition-colors"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label className="text-[var(--color-nude-secondary)] text-sm tracking-wide uppercase">Phone Number *</label>
            <div className="flex">
              <span className="bg-black/40 border border-white/10 border-r-0 p-3 text-white/70 select-none">+91</span>
              <input 
                required 
                type="tel" 
                pattern="[0-9]{10,}"
                title="Please enter at least 10 digits"
                className="w-full neumorphic-inset p-3 text-white focus:outline-none focus:border-[var(--color-gold-primary)] transition-colors"
              />
            </div>
          </div>

          {/* Event Date */}
          <div className="flex flex-col gap-2">
            <label className="text-[var(--color-nude-secondary)] text-sm tracking-wide uppercase">Event Date *</label>
            <input 
              required 
              type="date" 
              className="w-full neumorphic-inset p-3 text-white focus:outline-none focus:border-[var(--color-gold-primary)] transition-colors [color-scheme:dark]"
            />
          </div>
          
          {/* Venue */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-[var(--color-nude-secondary)] text-sm tracking-wide uppercase">Venue / Location *</label>
            <input 
              required 
              type="text" 
              className="w-full neumorphic-inset p-3 text-white focus:outline-none focus:border-[var(--color-gold-primary)] transition-colors"
            />
          </div>
        </div>

        {/* Services Required */}
        <div className="mb-8">
          <label className="text-[var(--color-nude-secondary)] text-sm tracking-wide uppercase mb-4 block">Services Required *</label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {servicesList.map(service => (
              <label key={service} className="flex items-center gap-2 cursor-pointer group">
                <div className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                  selectedServices.includes(service) 
                    ? "bg-[var(--color-gold-primary)] border-[var(--color-gold-primary)]" 
                    : "border-white/20 group-hover:border-[var(--color-gold-primary)]/50"
                }`}>
                  {selectedServices.includes(service) && <Check size={14} className="text-[var(--color-dark-primary)]" />}
                </div>
                <span className={`text-sm transition-colors ${selectedServices.includes(service) ? "text-white" : "text-white/60 group-hover:text-white"}`}>
                  {service}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Vision Textarea */}
        <div className="flex flex-col gap-2 mb-10">
          <label className="text-[var(--color-nude-secondary)] text-sm tracking-wide uppercase">Tell Me About Your Vision (Optional)</label>
          <textarea 
            rows={4}
            className="w-full neumorphic-inset p-3 text-white focus:outline-none focus:border-[var(--color-gold-primary)] transition-colors resize-none"
            placeholder="Share details about your outfit, desired look, or any inspirations..."
          />
        </div>

        {/* Submit Button */}
        <button 
          disabled={isSubmitting || selectedServices.length === 0}
          type="submit"
          className="w-full py-5 bg-gradient-to-r from-[var(--color-gold-primary)] to-[var(--color-gold-secondary)] text-[var(--color-dark-primary)] font-medium tracking-widest uppercase text-sm hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Processing..." : "Send Booking Request"}
        </button>
      </form>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[var(--color-dark-secondary)] border border-[var(--color-gold-primary)] p-10 max-w-lg w-full text-center relative"
            >
              <button 
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-[var(--color-gold-primary)] transition-colors"
              >
                <X size={24} />
              </button>
              
              <h2 className="font-serif text-3xl text-white mb-4">Request Received</h2>
              <p className="text-[var(--color-nude-primary)] opacity-80 mb-8">
                Your booking request has been sent successfully! Our team will review your details and get back to you within 24-48 hours.
              </p>
              
              <button 
                onClick={() => setShowSuccess(false)}
                className="px-8 py-3 border border-[var(--color-gold-primary)] text-[var(--color-gold-primary)] uppercase tracking-widest text-sm hover:bg-[var(--color-gold-primary)] hover:text-[var(--color-dark-primary)] transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function BookingForm() {
  return (
    <Suspense fallback={<div className="h-96 w-full glassmorphism flex items-center justify-center"><div className="w-8 h-8 border-t-2 border-[var(--color-gold-primary)] rounded-full animate-spin"></div></div>}>
      <BookingFormContent />
    </Suspense>
  );
}
