/**
 * HowItWorks Component
 *
 * Displays the step-by-step process timeline for project delivery.
 * Shows transparency and professionalism in the workflow.
 */

import React from "react";
import Section from "../ui/Section";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface Step {
  number: string;
  title: string;
  description: string;
  duration: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Share Requirements",
    description:
      "Tell us your project requirements, tech stack, and deadline via WhatsApp or email",
    duration: "5 mins",
  },
  {
    number: "02",
    title: "Get Quotation",
    description:
      "Receive detailed quote with timeline and deliverables breakdown",
    duration: "10 mins",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Our team builds your project with clean code, documentation, and regular updates",
    duration: "1-7 days",
  },
  {
    number: "04",
    title: "Review & Delivery",
    description:
      "Get complete source code, documentation, and deployment with demo",
    duration: "Same day",
  },
  {
    number: "05",
    title: "Support",
    description: "Free revisions and technical support to ensure your success",
    duration: "Always",
  },
];

const HowItWorks: React.FC = () => {
  return (
    <Section id="how-it-works" className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center relative">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            <span className="text-brand-500 font-mono text-xl mr-2">02.</span>
            How It Works
          </h2>

          {/* Enhanced Underline with Animation */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
          </div>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            Simple, transparent process from idea to delivery
          </p>

          {/* Decorative Code Comment */}
          <p className="text-brand-500/60 font-mono text-xs mt-3">
            {"// 5 easy steps ↓"}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              {/* Step Card */}
              <div className="relative group">
                {/* Connecting Line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[calc(100%+0.5rem)] w-[calc(100%-1rem)] h-0.5 bg-slate-800 group-hover:bg-brand-500/30 transition-colors z-0">
                    <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-800 group-hover:text-brand-500/50 transition-colors" />
                  </div>
                )}

                {/* Card */}
                <div className="relative bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-brand-500/50 rounded-lg p-5 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/10 hover:-translate-y-1 z-10">
                  {/* Number Badge */}
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-600/20 to-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 font-bold font-mono mb-4 group-hover:scale-110 transition-transform">
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-bold mb-2 text-sm">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-xs leading-relaxed mb-3">
                    {step.description}
                  </p>

                  {/* Duration Badge */}
                  <div className="flex items-center gap-1.5 text-xs font-mono">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500"></div>
                    <span className="text-slate-500">{step.duration}</span>
                  </div>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-full font-mono text-xs text-slate-500">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-500" />
            <span>Delivery timeline customized to your deadline</span>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default HowItWorks;
