import ScrollMarquee from "@/components/ScrollMarquee";
import BookingForm from "@/components/BookingForm";

export default function BookNow() {
  return (
    <div className="bg-[var(--color-dark-primary)] min-h-screen pt-24 flex flex-col">
      <ScrollMarquee />
      
      <section className="flex-grow w-full py-16 md:py-24 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full max-h-[800px] bg-[var(--color-gold-primary)]/5 blur-3xl rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 relative z-10">
          
          {/* Left Side: Contact Info */}
          <div className="w-full lg:w-1/3 flex flex-col mt-8">
            <span className="text-[var(--color-gold-primary)] uppercase tracking-[0.2em] text-sm mb-4 block">
              Contact
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-white mb-8">
              Let's Create Magic
            </h1>
            <p className="text-[var(--color-nude-primary)] opacity-80 mb-12 text-lg leading-relaxed">
              Please fill out the consultation request form with your event details. We recommend booking 6-9 months in advance for peak wedding season.
            </p>
            
            <div className="flex flex-col gap-8 mt-auto border-t border-white/10 pt-8">
              <div>
                <h4 className="text-[var(--color-gold-primary)] uppercase tracking-widest text-xs mb-2">Email</h4>
                <a href="mailto:hello@elegancestudio.com" className="text-white hover:text-[var(--color-nude-primary)] transition-colors text-lg">
                  hello@elegancestudio.com
                </a>
              </div>
              
              <div>
                <h4 className="text-[var(--color-gold-primary)] uppercase tracking-widest text-xs mb-2">Studio Location</h4>
                <p className="text-white/80">
                  Mumbai, India<br/>
                  <span className="text-white/50 text-sm mt-1 block">Available globally for destination events</span>
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Side: Form */}
          <div className="w-full lg:w-2/3">
            <BookingForm />
          </div>
          
        </div>
      </section>
    </div>
  );
}
