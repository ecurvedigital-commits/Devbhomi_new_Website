import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustMarquee from "../components/TrustMarquee";
import Stats from "../components/Stats";
import Solutions from "../components/Solutions";
import Features from "../components/Features";
import Process from "../components/Process";
import WhyChooseUs from "../components/WhyChooseUs";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import DemoSection from "../components/DemoSection";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ui/ScrollProgress";
import FloatingWhatsApp from "../components/ui/FloatingWhatsApp";

const LandingPage = () => (
  <div className="min-h-screen bg-cream text-mocha font-sans selection:bg-caramel selection:text-white overflow-x-clip">
    <ScrollProgress />
    <Navbar />
    <Hero />
    <TrustMarquee />
    <Stats />
    <Solutions />
    <Features />
    <Process />
    <WhyChooseUs />
    <Pricing />
    <Testimonials />
    <FAQ />
    <DemoSection />
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default LandingPage;
