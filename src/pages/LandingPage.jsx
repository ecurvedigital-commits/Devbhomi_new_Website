import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Solutions from "../components/Solutions";
import WhyChooseUs from "../components/WhyChooseUs";
import DemoSection from "../components/DemoSection";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Solutions />
      <WhyChooseUs />
      <DemoSection />
      <Footer />
    </div>
  );
};

export default LandingPage;
