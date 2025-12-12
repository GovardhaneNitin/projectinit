/**
 * ProjectsSection Component
 *
 * Displays different types of projects offered.
 * Features:
 * - Responsive card grid layout
 * - Numbered badges for each project type
 * - Hover effects with scale and glow
 * - Tech stack examples for each category
 * - Call-to-action for custom projects
 */

import React, { useState } from "react";
import { PROJECT_TYPES } from "../../constants";
import Section from "../ui/Section";
import Button from "../ui/Button";
import { LucideIcon } from "lucide-react";
import EarlyBirdModal from "../ui/EarlyBirdModal";

/**
 * Individual Project Card Component
 * Displays a single project type with icon, title, and tech examples
 */
interface ProjectCardProps {
  id: string;
  title: string;
  examples: string;
  icon: LucideIcon;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  examples,
  icon: Icon,
  index,
}) => {
  return (
    <div className="group relative">
      {/* Card Content */}
      <div className="relative bg-slate-900/95 backdrop-blur-sm border border-slate-800 hover:border-brand-500/50 rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/10">
        {/* Number Badge */}
        <div className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 text-sm font-bold font-mono group-hover:text-brand-400 group-hover:border-brand-500/50 transition-all duration-300">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Icon Container */}
        <div className="mb-5 w-14 h-14 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-400 group-hover:border-brand-500/50 transition-all duration-300">
          <Icon className="w-7 h-7" />
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
          {title}
        </h3>

        {/* Separator Line */}
        <div className="w-12 h-0.5 bg-slate-700 group-hover:bg-brand-500 group-hover:w-full transition-all duration-500 mb-4"></div>

        {/* Tech Stack Examples */}
        <div className="flex items-start gap-2 text-sm">
          <div className="flex-shrink-0 mt-1">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-500"></div>
          </div>
          <p className="text-slate-400 leading-relaxed">{examples}</p>
        </div>
      </div>
    </div>
  );
};

/**
 * Main Projects Section
 * Wraps all project cards with section heading and CTA
 */
const ProjectsSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <EarlyBirdModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      <Section id="types" grid>
        {/* Section Header with Enhanced Styling */}
        <div className="mb-16 text-center relative">
          {/* Background Decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
              <span className="text-brand-500 font-mono text-xl mr-2">02.</span>
              Popular Project Types
            </h2>

            {/* Enhanced Underline with Animation */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
              <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
              <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
            </div>

            <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
              From web apps to AI/ML solutions, we deliver cutting-edge projects
              tailored to your needs
            </p>

            {/* Decorative Code Comment */}
            <p className="text-brand-500/60 font-mono text-xs mt-3">
              {"// Choose your tech stack ↓"}
            </p>
          </div>
        </div>

        {/* Projects Grid with Better Spacing */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {PROJECT_TYPES.map((type, idx) => (
            <ProjectCard
              key={type.id}
              id={type.id}
              title={type.title}
              examples={type.examples}
              icon={type.icon}
              index={idx}
            />
          ))}
        </div>

        {/* Enhanced Bottom CTA */}
        <div className="mt-16 text-center relative">
          {/* Decorative Line Above */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-800 to-slate-700"></div>
            <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg">
              <span className="text-slate-500 font-mono text-xs">
                CUSTOM PROJECTS
              </span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-800 to-slate-700"></div>
          </div>

          <div className="max-w-xl mx-auto bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
            <p className="text-slate-400 font-mono text-sm mb-4">
              <span className="text-brand-500">{"// "}</span>
              Don't see your project type? We handle custom requests too!
            </p>
            <Button
              variant="secondary"
              className="inline-flex"
              onClick={() => setIsModalOpen(true)}
            >
              Join Early Bird Offer
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
};

export default ProjectsSection;
