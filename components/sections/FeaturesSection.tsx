/**
 * FeaturesSection Component
 *
 * Displays features in a modern code-block style with JSON/API aesthetic.
 * Clean programming-focused design without terminal chrome.
 *
 * Features:
 * - JSON-inspired layout
 * - Console.log() style presentation
 * - Modern code block design
 * - Professional developer aesthetic
 */

import React from "react";
import { FEATURES } from "../../constants";
import Section from "../ui/Section";
import { LucideIcon, ChevronRight } from "lucide-react";

/**
 * Individual Feature Item Component
 * Displays a single feature in console.log/JSON style
 */
interface FeatureItemProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
}

const FeatureItem: React.FC<FeatureItemProps> = ({
  id,
  title,
  description,
  icon: Icon,
  index,
}) => {
  return (
    <div className="group relative">
      {/* Console.log() style container */}
      <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-brand-500/50 rounded-lg p-5 transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/10 hover:-translate-y-1">
        {/* Header with line number and method */}
        <div className="flex items-center gap-2 mb-4 font-mono text-xs text-slate-500">
          <span className="px-2 py-0.5 bg-slate-800 rounded text-brand-400 font-bold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <ChevronRight className="w-3 h-3 text-brand-500" />
          <span className="text-purple-400">console</span>
          <span className="text-slate-600">.</span>
          <span className="text-blue-400">log</span>
          <span className="text-slate-600">(</span>
          <span className="text-emerald-400">feature</span>
          <span className="text-slate-600">)</span>
        </div>

        {/* Icon and Title Row */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-brand-600/20 to-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white group-hover:text-brand-400 transition-colors">
            {title}
          </h3>
        </div>

        {/* Description as code comment */}
        <div className="pl-0">
          <p className="text-slate-400 text-sm leading-relaxed">
            {description}
          </p>
        </div>

        {/* Bottom metadata */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between font-mono text-xs">
          <span className="text-slate-600">
            id: <span className="text-slate-500">"{id}"</span>
          </span>
          <span className="text-brand-500/50 group-hover:text-brand-500 transition-colors">
            ✓ active
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Main Features Section
 * Modern code-block inspired layout
 */
const FeaturesSection: React.FC = () => {
  return (
    <Section id="features" darker className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center relative">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            <span className="text-brand-500 font-mono text-xl mr-2">01.</span>
            What You Get
          </h2>

          {/* Enhanced Underline with Animation */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
          </div>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            Everything you need for a complete project submission, delivered
            with precision and care
          </p>

          {/* Decorative Code Comment */}
          <p className="text-brand-500/60 font-mono text-xs mt-3">
            {"// All features included ↓"}
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {FEATURES.map((feature, idx) => (
          <FeatureItem
            key={feature.id}
            id={feature.id}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
            index={idx}
          />
        ))}
      </div>

      {/* Bottom decoration */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-full font-mono text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
          <span>All features included in every project</span>
        </div>
      </div>
    </Section>
  );
};

export default FeaturesSection;
