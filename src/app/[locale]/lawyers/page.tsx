import LawyersHeroSection from "@/components/sections/lawyers/LawyersHeroSection";
import LawyersAboutSection from "@/components/sections/lawyers/LawyersAboutSection";
import LawyersCoursesSection from "@/components/sections/lawyers/LawyersCoursesSection";
import LawyersUpcomingSection from "@/components/sections/lawyers/LawyersUpcomingSection";
import LawyersStatsSection from "@/components/sections/lawyers/LawyersStatsSection";
import LawyersInstructorsSection from "@/components/sections/lawyers/LawyersInstructorsSection";
import LawyersTestimonialsSection from "@/components/sections/lawyers/LawyersTestimonialsSection";

export default function LawyersPage() {
  return (
    <>
      <LawyersHeroSection />
      <LawyersAboutSection />
      <LawyersCoursesSection />
      <LawyersUpcomingSection />
      <LawyersStatsSection />
      <LawyersInstructorsSection />
      <LawyersTestimonialsSection />
    </>
  );
}
