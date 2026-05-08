import HorizontalGallery from "@/components/HorizontalGallery";
import PricingSection from "@/components/PricingSection";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";

export default function Works() {
  return (
    <>
      <div className="pt-24 bg-[var(--color-dark-primary)]">
        <HorizontalGallery />
      </div>
      <PricingSection />
      <BeforeAfterSlider />
      <FAQAccordion />
      <FinalCTA />
    </>
  );
}
