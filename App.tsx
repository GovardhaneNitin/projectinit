/**
 * Main App Component
 *
 * Root component that composes all sections of the landing page.
 * Structure:
 * - Layout: Navbar (fixed), Main content, Footer
 * - Sections: Hero, Features, Projects, Pricing, Call-to-Action
 *
 * All sections are properly organized in their respective folders:
 * - components/layout: Navbar, Footer
 * - components/sections: HeroSection, FeaturesSection, ProjectsSection, PricingSection, CallToAction
 * - components/ui: Reusable UI components (Button, Section, CodeBlockDisplay)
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
import CallToAction from "./components/sections/CallToAction";

/**
 * Main Application Component
 * Renders the complete landing page with all sections
 */
function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 font-sans selection:bg-brand-500/30">
      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero/Landing Section */}
        <HeroSection />

        {/* Features Section - What customers get */}
        <FeaturesSection />

        {/* Projects Section - Types of projects offered */}
        <ProjectsSection />

        {/* Pricing Section - Pricing tiers */}
        <PricingSection />

        {/* Call to Action Section - Final conversion push */}
        <CallToAction />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
