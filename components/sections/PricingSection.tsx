/**
 * PricingSection Component
 *
 * Displays pricing tiers with detailed feature lists.
 * Features:
 * - Three pricing tiers (Basic, Standard, Premium)
 * - Recommended badge for featured tier
 * - Gradient border for recommended plan
 * - Feature list with checkmarks
 * - Call-to-action buttons for each tier
 *
 * Layout: Responsive grid (1-3 columns), recommended tier slightly elevated on desktop
 */

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { PRICING_TIERS, WHATSAPP_LINK } from "../../constants";
import Section from "../ui/Section";
import Button from "../ui/Button";

/**
 * Individual Pricing Card Component
 * Displays a single pricing tier with features and CTA button
 */
interface PricingCardProps {
  id: string;
  name: string;
  priceRange: string;
  features: string[];
  recommended: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({
  name,
  priceRange,
  features,
  recommended,
}) => {
  return (
    <div
      className={`relative flex flex-col p-1 rounded-xl transition-all duration-300 ${
        recommended
          ? "bg-gradient-to-b from-brand-500 to-brand-900 shadow-2xl shadow-brand-900/20 transform md:-translate-y-4"
          : "bg-slate-800 border border-slate-700 hover:border-slate-600"
      }`}
    >
      <div
        className={`h-full w-full rounded-lg p-6 flex flex-col ${
          recommended ? "bg-slate-900" : "bg-slate-950"
        }`}
      >
        {/* Recommended Badge */}
        {recommended && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 bg-brand-500 text-black text-[10px] font-bold uppercase px-3 py-1 rounded-sm tracking-widest shadow-lg">
            Recommended
          </div>
        )}

        {/* Tier Name */}
        <h3 className="text-lg font-bold text-white mb-1">{name}</h3>

        {/* Price Range */}
        <div className="text-2xl font-mono font-bold text-brand-400 mb-6 pb-6 border-b border-slate-800">
          {priceRange}
        </div>

        {/* Features List */}
        <ul className="space-y-4 mb-8 flex-1">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <CheckCircle2
                className={`w-4 h-4 flex-shrink-0 mt-1 ${
                  recommended ? "text-brand-500" : "text-slate-600"
                }`}
              />
              <span className="text-sm text-slate-300">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Button
          as="a"
          href={WHATSAPP_LINK}
          variant={recommended ? "primary" : "secondary"}
          fullWidth
          className={recommended ? "shadow-lg shadow-brand-500/20" : ""}
          icon={false}
        >
          npm_start_project
        </Button>
      </div>
    </div>
  );
};

/**
 * Main Pricing Section
 * Wraps all pricing cards with section heading
 */
const PricingSection: React.FC = () => {
  return (
    <Section id="pricing" darker className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center relative">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            <span className="text-brand-500 font-mono text-xl mr-2">03.</span>
            Pricing Guide
          </h2>

          {/* Enhanced Underline with Animation */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
          </div>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            Transparent pricing based on project complexity and requirements
          </p>

          {/* Decorative Code Comment */}
          <p className="text-brand-500/60 font-mono text-xs mt-3">
            {"// Choose your package ↓"}
          </p>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PRICING_TIERS.map((tier) => (
          <PricingCard
            key={tier.id}
            id={tier.id}
            name={tier.name}
            priceRange={tier.priceRange}
            features={tier.features}
            recommended={tier.recommended}
          />
        ))}
      </div>

      {/* Payment Terms Callout */}
      <div className="max-w-3xl mx-auto mt-12">
        <div className="bg-gradient-to-r from-brand-900/30 via-brand-800/20 to-brand-900/30 border-2 border-brand-500/40 rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
            <p className="text-brand-400 font-mono text-sm uppercase tracking-wider font-bold">
              Payment Terms
            </p>
            <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
          </div>
          <p className="text-white text-lg font-semibold">
            50% Advance Payment Required to Start Your Project
          </p>
          <p className="text-slate-400 text-sm mt-2">
            We ensure quality work with upfront commitment from both sides
          </p>
        </div>
      </div>
    </Section>
  );
};

export default PricingSection;
