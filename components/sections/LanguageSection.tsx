/**
 * LanguageSection Component
 *
 * Displays supported programming languages and technologies.
 * Features:
 * - Visual grid of technology icons with custom colors
 * - Professional categorization
 * - Trust-building for language diversity
 * - Clean, modern presentation with hover effects
 */

import React from "react";
import { Code2, Database, Brain, Cloud, Boxes, Layers } from "lucide-react";

interface Technology {
  name: string;
  icon: React.ElementType;
  color: string;
  category: string;
}

const technologies: Technology[] = [
  // Frontend Frameworks
  {
    name: "Next.js",
    icon: Layers,
    color: "from-slate-800 to-black",
    category: "Frontend",
  },
  {
    name: "React.js",
    icon: Boxes,
    color: "from-cyan-500 to-blue-600",
    category: "Frontend",
  },

  // Backend Languages
  {
    name: "Node.js",
    icon: Boxes,
    color: "from-green-500 to-emerald-600",
    category: "Backend",
  },
  {
    name: "PHP",
    icon: Code2,
    color: "from-indigo-500 to-purple-600",
    category: "Backend",
  },
  {
    name: "Python",
    icon: Code2,
    color: "from-blue-500 to-yellow-500",
    category: "Backend",
  },
  {
    name: "Java",
    icon: Code2,
    color: "from-red-500 to-orange-600",
    category: "Backend",
  },

  // Databases
  {
    name: "MySQL",
    icon: Database,
    color: "from-blue-600 to-cyan-600",
    category: "Database",
  },
  {
    name: "MongoDB",
    icon: Database,
    color: "from-green-600 to-teal-600",
    category: "Database",
  },

  // Specialized
  {
    name: "AI/ML",
    icon: Brain,
    color: "from-purple-600 to-pink-600",
    category: "Specialized",
  },
  {
    name: "AWS",
    icon: Cloud,
    color: "from-orange-500 to-yellow-500",
    category: "Cloud",
  },
];

const LanguageSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center relative">
          {/* Background Decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
              <span className="text-brand-500 font-mono text-xl mr-2">08.</span>
              Technologies We Master
            </h2>

            {/* Enhanced Underline with Animation */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
              <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
              <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
            </div>

            <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
              From web to mobile, AI to databases — we build projects in any
              language or framework you need
            </p>

            {/* Decorative Code Comment */}
            <p className="text-brand-500/60 font-mono text-xs mt-3">
              {"// Tech stack library ↓"}
            </p>
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className="group relative p-6 bg-slate-900/50 border border-slate-800 hover:border-brand-500/50 transition-all duration-300 rounded-sm overflow-hidden"
              >
                {/* Animated gradient line on top */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                {/* Icon with gradient background */}
                <div
                  className={`w-12 h-12 mx-auto mb-3 rounded bg-gradient-to-br ${tech.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Technology name */}
                <p className="text-center text-white font-semibold text-sm">
                  {tech.name}
                </p>

                {/* Category label */}
                <p className="text-center text-slate-600 text-xs mt-1 font-mono">
                  {tech.category}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional message */}
        <div className="text-center mt-10">
          <p className="text-slate-400 text-sm">
            Don't see your technology?{" "}
            <span className="text-brand-400 font-semibold">
              We work with 20+ languages and frameworks
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default LanguageSection;
