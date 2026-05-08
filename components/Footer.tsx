import Link from "next/link";
import { Camera, MessageCircle, Video, MessageSquare, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-dark-secondary)] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="group flex items-center gap-2">
              <span className="font-serif text-3xl tracking-wide text-white group-hover:text-[var(--color-gold-primary)] transition-colors">
                ELEGANCE
              </span>
            </Link>
            <p className="text-[var(--color-nude-secondary)] text-sm max-w-xs leading-relaxed opacity-80">
              Where Art Meets Glamour. Elevating your natural beauty with premium, bespoke makeup artistry tailored for your most unforgettable moments.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-xl text-white tracking-wide mb-2">Explore</h4>
            <nav className="flex flex-col gap-3">
              {["Home", "Works", "Gallery", "Blog", "Book Now"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
                  className="text-sm text-[var(--color-nude-primary)] opacity-70 hover:opacity-100 hover:text-[var(--color-gold-primary)] transition-colors w-fit"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Socials & Contact Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-xl text-white tracking-wide mb-2">Connect</h4>
            <p className="text-sm text-[var(--color-nude-primary)] opacity-70 mb-4">
              Follow our journey and discover the latest in luxury bridal and editorial styling.
            </p>
            <div className="flex items-center gap-4">
              {[Camera, MessageCircle, Video, MessageSquare, Heart].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[var(--color-nude-primary)] hover:border-[var(--color-gold-primary)] hover:text-[var(--color-gold-primary)] transition-all hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--color-nude-secondary)] opacity-60">
          <p>© {new Date().getFullYear()} Elegance Makeup Studio. All rights reserved.</p>
          <p className="tracking-widest uppercase text-center">
            Thank You For Visiting • Let&apos;s Create Your Perfect Look Together
          </p>
        </div>
      </div>
    </footer>
  );
}
