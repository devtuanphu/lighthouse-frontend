import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import BookshelfSection from "@/components/sections/BookshelfSection";
import LawFirmsSection from "@/components/sections/LawFirmsSection";
import OpportunitiesSection from "@/components/sections/OpportunitiesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import HighlightTabs from "@/components/sections/HighlightTabs";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ArticlesSection from "@/components/sections/ArticlesSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <BookshelfSection />
      <LawFirmsSection />
      <OpportunitiesSection />
      <TestimonialsSection />
      <HighlightTabs />
      <ServicesGrid />
      <ArticlesSection />
      <CTASection />
    </>
  );
}
