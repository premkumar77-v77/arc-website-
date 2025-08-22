import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProjectsGrid from "@/components/ProjectsGrid";
import SustainabilitySection from "@/components/SustainabilitySection";
import RecordsSection from "@/components/RecordsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ProjectsGrid />
      <SustainabilitySection />
      <RecordsSection />
      <Footer />
    </div>
  );
};

export default Index;
