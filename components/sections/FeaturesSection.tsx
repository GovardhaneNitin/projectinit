/**
 * FeaturesSection Component
 *
 * Displays the features/benefits section highlighting what customers receive.
 * Shows a grid of feature cards with icons and descriptions.
 *
 * Features:
 * - Responsive grid layout (1-2-3 columns)
 * - Interactive hover effects on cards
 * - Animated gradient line on hover
 * - Icon changes color on hover
 */

import React from "react";
import { FEATURES } from "../../constants";
import Section from "../ui/Section";
import { LucideIcon } from "lucide-react";

/**
 * Individual Feature Card Component
 * Displays a single feature with icon, title, and description
 */
interface FeatureCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  id,
  title,
  description,
  icon: Icon,
}) => {
  return (
    <div className="group relative p-6 bg-slate-900/50 border border-slate-800 hover:border-brand-500/50 transition-all duration-300 rounded-sm overflow-hidden">
      {/* Animated gradient line on top (visible on hover) */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

      {/* Icon and ID */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-brand-400 group-hover:text-white group-hover:bg-brand-600 transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-mono text-slate-600 group-hover:text-brand-500/70">
          .feat-{id}
        </span>
      </div>

      {/* Title and Description */}
      <h3 className="text-lg font-bold text-slate-100 mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

/**
 * Main Features Section
 * Wraps all feature cards with section heading
 */
const FeaturesSection: React.FC = () => {
  return (
    <Section id="features" darker className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
          <span className="text-brand-500 font-mono text-xl mr-2">01.</span>
          What You Get
        </h2>
        <div className="h-1 w-20 bg-brand-600 rounded-full mx-auto"></div>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
          Everything you need for a complete project submission, delivered with
          precision and care
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feature) => (
          <FeatureCard
            key={feature.id}
            id={feature.id}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </Section>
  );
};

export default FeaturesSection;
