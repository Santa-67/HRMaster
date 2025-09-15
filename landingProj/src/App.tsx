import React from "react";
import Navbar from "./components/Navbar";
import BackgroundImage from "./components/BackgroundImage";
import DashboardCard from "./components/DashboardCard";
import KeyFeatures from "./components/KeyFeatures";
import Integrations from "./components/Integrations";
import TestimonialCard from "./components/TestimonialsSection";
import PricingSection from "./components/PricingSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

import "./App.css";

function App() {
  return (
    <div>
      <BackgroundImage />
      <Navbar />
      <div className="hero-section">
        <h1 className="hero-title">Revolutionize your HR</h1>
        <h2 className="hero-subtitle">Management</h2>
        <button className="hero-btn">Start Free Trial</button>
        <DashboardCard/>
      </div>
      <KeyFeatures />
      <Integrations/>
      <TestimonialCard/>
      <PricingSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}

export default App;