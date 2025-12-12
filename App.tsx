/**
 * Main App Component
 *
 * Root component that composes all sections of the landing page.
 * Structure:
 * - Layout: Navbar (fixed), Main content, Footer
 * - Sections: Hero, Features, Projects, Pricing, Why Choose Us, Testimonials, Languages, Call-to-Action
 * - Floating: WhatsApp Button
 *
 * All sections are properly organized in their respective folders:
 * - components/layout: Navbar, Footer
 * - components/sections: All content sections
 * - components/ui: Reusable UI components (Button, Section, CodeBlockDisplay, WhatsAppButton, EarlyBirdModal)
 */

import React from "react";

// Layout Components
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Section Components
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import HowItWorks from "./components/sections/HowItWorks";
import ProjectsSection from "./components/sections/ProjectsSection";
import PricingSection from "./components/sections/PricingSection";
import ComparisonTable from "./components/sections/ComparisonTable";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import FAQ from "./components/sections/FAQ";
import Testimonials from "./components/sections/Testimonials";
import LanguageSection from "./components/sections/LanguageSection";
import CallToAction from "./components/sections/CallToAction";

// UI Components
import WhatsAppButton from "./components/ui/WhatsAppButton";

/**
 * Main Application Component
 * Renders the complete landing page with all sections in optimized order.
 *
 * Section Flow:
 * 1. Hero → Initial landing with early bird offer
 * 2. Features → What students get with projects
 * 3. How It Works → Step-by-step process timeline
 * 4. Project Types → Popular project categories
 * 5. Pricing → Three tier pricing structure
 * 6. Comparison Table → Why choose us vs DIY/Others
 * 7. Why Choose Us → Additional trust building
 * 8. Testimonials → Student success stories
 * 9. Languages → Technology stack showcase
 * 10. Call to Action → Final conversion push
 * 11. FAQ → Common questions answered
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

        {/* 3. How It Works - Process Timeline */}
        <HowItWorks />

        {/* 4. Popular Project Types */}
        <ProjectsSection />

        {/* 5. Pricing */}
        <PricingSection />

        {/* 6. Comparison Table */}
        <ComparisonTable />

        {/* 7. Why Choose Us - Trust Building */}
        <WhyChooseUs />

        {/* 8. Testimonials - Social Proof */}
        <Testimonials />

        {/* 9. Languages & Technologies */}
        <LanguageSection />

        {/* 10. Final Call to Action */}
        <CallToAction />

        {/* 11. FAQ - Common Questions */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
