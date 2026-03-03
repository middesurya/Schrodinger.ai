import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import UseCasesSection from "./components/sections/UseCasesSection";
import AboutSection from "./components/sections/AboutSection";
import CTASection from "./components/sections/CTASection";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <UseCasesSection />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
