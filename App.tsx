/**
 * Main App Component
 *
 * Root component that composes all sections of the landing page.
 * Structure:
 * - Layout: Navbar (fixed), Main content, Footer, WhatsApp Button
 * - Sections: Hero, Features, Projects, Pricing, Why Choose Us, Testimonials, Samples, Urgency, Languages, Call-to-Action
 *
 * All sections are properly organized in their respective folders:
 * - components/layout: Navbar, Footer
 * - components/sections: All content sections
 * - components/ui: Reusable UI components (Button, Section, CodeBlockDisplay, WhatsAppButton)
 */

import React from "react";

// Layout Components
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Section Components
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import PricingSection from "./components/sections/PricingSection";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Testimonials from "./components/sections/Testimonials";
import ProjectSamples from "./components/sections/ProjectSamples";
import LanguageSection from "./components/sections/LanguageSection";
import CallToAction from "./components/sections/CallToAction";

// UI Components
import WhatsAppButton from "./components/ui/WhatsAppButton";

/**
 * Main Application Component
 * Renders the complete landing page with all sections in optimized order
 * Recommended structure: Hero → What You Get → Project Types → Pricing →
 * Why Choose Us → Testimonials → Samples → Urgency → Languages → Final CTA
 */
function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 font-sans selection:bg-brand-500/30">
      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* 1. Hero/Landing Section */}
        <HeroSection />

        {/* 2. What You Get - Features Section */}
        <FeaturesSection />

        {/* 3. Popular Project Types */}
        <ProjectsSection />

        {/* 4. Pricing */}
        <PricingSection />

        {/* 5. Why Choose Us - Trust Building */}
        <WhyChooseUs />

        {/* 6. Testimonials - Social Proof */}
        <Testimonials />

        {/* 7. Project Samples - Credibility */}
        <ProjectSamples />

        {/* 8. Languages & Technologies */}
        <LanguageSection />

        {/* 9. Final Call to Action */}
        <CallToAction />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
