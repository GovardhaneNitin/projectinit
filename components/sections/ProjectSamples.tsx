/**
 * ProjectSamples Component
 *
 * Displays blurred sample screenshots of completed projects.
 * Features:
 * - Blurred images for privacy
 * - Project categories
 * - Case study highlights
 */

import React from "react";
import Section from "../ui/Section";

const samples = [
  {
    title: "Disease Prediction System (MERN)",
    category: "AI/ML + Full Stack",
    features: [
      "ML Model Integration",
      "Patient Data Analysis",
      "Prediction Dashboard",
    ],
  },
  {
    title: "Converso - AI Teacher Web App",
    category: "Next.js Full Stack + AI",
    features: [
      "AI-Powered Teaching",
      "Interactive Learning",
      "Real-time Chat Interface",
    ],
  },
  {
    title: "Android Food Delivery App",
    category: "Mobile App",
    features: ["Real-time Tracking", "Payment Integration", "Rating System"],
  },
];

const ProjectSamples: React.FC = () => {
  return (
    <Section id="samples" className="border-t border-slate-900">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
          <span className="text-brand-500 font-mono text-xl mr-2">06.</span>
          Project Samples
        </h2>
        <div className="h-1 w-20 bg-brand-600 rounded-full mx-auto"></div>
        <p className="text-slate-400 mt-4">
          Here's a glimpse of our high-quality deliverables
        </p>
      </div>

      {/* Samples Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {samples.map((sample, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-brand-500/50 transition-all duration-300 group"
          >
            {/* Blurred Screenshot Placeholder */}
            <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
              <div className="absolute inset-0 backdrop-blur-3xl bg-slate-900/80 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin mx-auto mb-3"></div>
                  <p className="text-slate-500 text-xs font-mono">
                    Sample Preview
                  </p>
                </div>
              </div>
              {/* Fake code/UI elements for visual interest */}
              <div className="absolute top-4 left-4 space-y-2 opacity-20">
                <div className="w-32 h-3 bg-brand-500 rounded"></div>
                <div className="w-24 h-3 bg-slate-600 rounded"></div>
                <div className="w-28 h-3 bg-slate-600 rounded"></div>
              </div>
            </div>

            {/* Sample Details */}
            <div className="p-6">
              <div className="inline-block px-3 py-1 bg-brand-900/30 border border-brand-500/30 rounded-full text-brand-400 text-xs font-mono mb-3">
                {sample.category}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                {sample.title}
              </h3>
              <ul className="space-y-2">
                {sample.features.map((feature, i) => (
                  <li
                    key={i}
                    className="text-slate-400 text-sm flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 bg-brand-500 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Privacy Note */}
      <div className="text-center mt-12">
        <p className="text-slate-500 text-sm font-mono">
          * Screenshots blurred to protect student privacy
        </p>
      </div>
    </Section>
  );
};

export default ProjectSamples;
