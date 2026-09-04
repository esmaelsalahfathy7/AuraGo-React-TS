import LandingSection from "./components/LandingSection";
import StatsSection from "./components/StatsSection";
import DestinationsSection from "./components/DestinationsSection";
import ToursSection from "./components/ToursSection";
// import BlogsSection from "./components/BlogsSection";
import ActivitiesSection from "./components/ActivitiesSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
// Import Icons

export default function Home() {
  return (
    <>
      <LandingSection />
      <StatsSection />
      <DestinationsSection />
      <ToursSection />
      {/* <BlogsSection /> */}
      <ActivitiesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
