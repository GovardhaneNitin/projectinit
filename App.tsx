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
import ProjectDemos from "./components/sections/ProjectDemos";
import PricingSection from "./components/sections/PricingSection";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Testimonials from "./components/sections/Testimonials";
import LanguageSection from "./components/sections/LanguageSection";
import CallToAction from "./components/sections/CallToAction";
import FAQ from "./components/sections/FAQ";

// UI Components
import WhatsAppButton from "./components/ui/WhatsAppButton";

/**
 * Main Application Component
 *
 * Renders the complete landing page with all sections in optimized conversion flow.
 * Each section has consistent py-20 spacing for uniform layout.
 *
 * Section Flow:
 * 1. Hero → Initial landing with early bird offer modal
 * 2. Features → What students get with each project
 * 3. How It Works → 5-step transparent process timeline
 * 4. Project Types → Popular project categories showcase
 * 5. Project Demos → Live examples of delivered projects
 * 6. Pricing → Three-tier pricing structure
 * 7. Why Choose Us → Trust building with key advantages
 * 8. Testimonials → Student success stories and reviews
 * 9. Languages → Technology stack we master
 * 10. Call to Action → Final conversion push with git theme
 * 11. FAQ → Common questions to reduce friction
 */
function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 font-sans selection:bg-brand-500/30">
      {/* Fixed Navigation Bar - Always visible at top */}
      <Navbar />

      {/* Main Content - All sections flow sequentially */}
      <main>
        {/* 1. Hero Section - Landing page with CTA */}
        <HeroSection />

        {/* 2. Features Section - Value proposition */}
        <FeaturesSection />

        {/* 3. Process Section - How we work */}
        <HowItWorks />

        {/* 4. Projects Section - What we build */}
        <ProjectsSection />

        {/* 5. Demos Section - Live project examples */}
        <ProjectDemos />

        {/* 6. Pricing Section - Cost transparency */}
        <PricingSection />

        {/* 7. Trust Section - Why choose us */}
        <WhyChooseUs />

        {/* 8. Testimonials Section - Social proof */}
        <Testimonials />

        {/* 9. Technologies Section - Tech stack showcase */}
        <LanguageSection />

        {/* 10. CTA Section - Final conversion opportunity */}
        <CallToAction />

        {/* 11. FAQ Section - Address common concerns */}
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
