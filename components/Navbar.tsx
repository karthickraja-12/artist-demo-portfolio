"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Works", path: "/works" },
  { name: "Blog", path: "/blog" },
  { name: "Gallery", path: "/gallery" },
  { name: "Book Now", path: "/book" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-gold-primary)] to-[var(--color-gold-secondary)] origin-left z-50"
        style={{ scaleX }}
      />
      <header
        className={cn(
          "fixed top-1 left-0 right-0 z-40 transition-all duration-300 ease-in-out px-6 md:px-12 py-4",
          isScrolled ? "glassmorphism py-3" : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-serif text-2xl md:text-3xl tracking-wide text-white group-hover:text-[var(--color-gold-primary)] transition-colors">
              ELEGANCE
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-nude-secondary)] hidden md:block mt-1">
              Makeup Studio
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={cn(
                  "text-sm uppercase tracking-wider transition-colors hover:text-[var(--color-gold-primary)]",
                  pathname === link.path
                    ? "text-[var(--color-gold-primary)] font-medium"
                    : "text-[var(--color-nude-primary)]"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white hover:text-[var(--color-gold-primary)] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-[var(--color-dark-primary)] z-30 flex flex-col items-center justify-center transition-transform duration-500 ease-in-out md:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "font-serif text-3xl tracking-widest transition-colors hover:text-[var(--color-gold-primary)]",
                pathname === link.path
                  ? "text-[var(--color-gold-primary)]"
                  : "text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
