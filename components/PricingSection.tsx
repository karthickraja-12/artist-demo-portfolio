"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const packages = [
  {
    name: "Pre-Wedding",
    price: "₹15,000",
    features: [
      "HD Makeup & Hairstyling",
      "Saree/Outfit Draping",
      "Lashes & Extensions",
      "Touch-up Kit included",
      "Up to 4 hours on location",
    ],
  },
  {
    name: "Reception Glam",
    price: "₹25,000",
    features: [
      "Signature Airbrush/HD Makeup",
      "Premium Hairstyling",
      "Custom Jewelry Setting",
      "Luxury Skin Prep",
      "Premium Mink Lashes",
    ],
  },
  {
    name: "Bridal Signature",
    price: "₹35,000",
    popular: true,
    features: [
      "Flawless HD/Airbrush Bridal Makeup",
      "Intricate Bridal Hairstyling",
      "Saree Draping & Accessory Setting",
      "Trial session included",
      "Luxury Touch-up Kit",
      "Early Morning availability",
    ],
  },
  {
    name: "Full Wedding Combo",
    price: "₹80,000",
    features: [
      "Bridal, Reception & Pre-Wedding",
      "2 Additional Party Makeups",
      "Dedicated Assistant",
      "Unlimited Touch-ups",
      "Full Day Coverage",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="w-full py-24 md:py-32 bg-[var(--color-dark-secondary)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm mb-4 block">
            Investment
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
            Premium Packages
          </h2>
          <p className="text-[var(--color-nude-primary)] opacity-70 max-w-2xl mx-auto">
            Transparent pricing for our most requested luxury services. Custom quotes available upon consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative flex flex-col p-8 neumorphic-flat border transition-all duration-300 hover:-translate-y-2 group
                ${pkg.popular ? "border-[var(--color-gold-primary)] shadow-[0_0_20px_rgba(201,169,110,0.2)]" : "border-white/10 hover:border-[var(--color-gold-primary)]/50"}
              `}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-gold-primary)] text-[var(--color-dark-primary)] text-xs font-bold uppercase tracking-widest px-4 py-1 z-10">
                  Most Popular
                </div>
              )}

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-[var(--color-gold-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <h3 className="font-serif text-2xl text-white mb-2 relative z-10">{pkg.name}</h3>
              <div className="text-[var(--color-gold-primary)] font-serif text-4xl mb-8 relative z-10">
                {pkg.price}
                <span className="text-sm font-sans text-[var(--color-nude-secondary)] opacity-50 block mt-1">Starting from</span>
              </div>

              <div className="flex-grow mb-8 relative z-10">
                <ul className="space-y-4">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="text-[var(--color-gold-primary)] shrink-0 mt-0.5" size={18} />
                      <span className="text-[var(--color-nude-primary)] opacity-80 text-sm leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link 
                href={`/book?package=${encodeURIComponent(pkg.name)}`}
                className={`w-full py-4 text-center text-sm uppercase tracking-widest transition-colors relative z-10
                  ${pkg.popular 
                    ? "bg-[var(--color-gold-primary)] text-[var(--color-dark-primary)] hover:bg-[var(--color-gold-secondary)] font-medium" 
                    : "border border-[var(--color-gold-primary)] text-[var(--color-gold-primary)] hover:bg-[var(--color-gold-primary)] hover:text-[var(--color-dark-primary)]"}
                `}
              >
                Book This Package
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
