/**
 * WhyChooseUs Component
 *
 * Displays key differentiators and reasons to choose our service.
 * Features:
 * - Trust-building bullet points
 * - Icon-based visual hierarchy
 * - Professional guarantees
 */

import React from "react";
import { Shield, Zap, Clock, Lock } from "lucide-react";
import Section from "../ui/Section";

const reasons = [
  {
    icon: Zap,
    title: "Built by Experienced Developer",
    description:
      "Your project is personally crafted by a skilled developer, ensuring quality and attention to detail.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery Guaranteed",
    description:
      "We meet deadlines without compromise. Your submission date is our priority.",
  },
  {
    icon: Shield,
    title: "Post-Delivery Support",
    description:
      "Get 7 days of expert assistance and troubleshooting after project delivery.",
  },
  {
    icon: Lock,
    title: "Confidential Service",
    description:
      "Complete privacy assured. Your project details stay secure and private.",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <Section id="why-us" className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center relative">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            <span className="text-brand-500 font-mono text-xl mr-2">06.</span>
            Why Choose Us
          </h2>

          {/* Enhanced Underline with Animation */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
          </div>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            We deliver quality projects that help you succeed in your academics
          </p>

          {/* Decorative Code Comment */}
          <p className="text-brand-500/60 font-mono text-xs mt-3">
            {"// Our advantages ↓"}
          </p>
        </div>
      </div>

      {/* Reasons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {reasons.map((reason, idx) => (
          <div
            key={idx}
            className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-brand-500/50 transition-all duration-300 group"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-900/30 rounded-lg flex items-center justify-center border border-brand-500/30 group-hover:border-brand-500 transition-colors">
                <reason.icon className="w-6 h-6 text-brand-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default WhyChooseUs;
