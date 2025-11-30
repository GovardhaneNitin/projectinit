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

import React from "react";
import { PROJECT_TYPES, WHATSAPP_LINK } from "../../constants";
import Section from "../ui/Section";
import Button from "../ui/Button";
import { LucideIcon } from "lucide-react";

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
    <div className="group relative bg-gradient-to-br from-slate-900/90 to-slate-900/50 border border-slate-800 hover:border-brand-500/50 rounded-xl p-6 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-500/10">
      {/* Number Badge (Top Right) */}
      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 text-xs font-mono group-hover:bg-brand-500 group-hover:text-black group-hover:border-brand-400 transition-all">
        {index + 1}
      </div>

      {/* Icon with Hover Animation */}
      <div className="mb-4 w-12 h-12 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-400 group-hover:bg-brand-500 group-hover:text-black group-hover:border-brand-400 group-hover:scale-110 transition-all duration-300">
        <Icon className="w-6 h-6" />
      </div>

      {/* Project Title */}
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
        {title}
      </h3>

      {/* Tech Stack Examples */}
      <div className="flex items-start gap-2 text-sm">
        <span className="text-slate-500 font-mono mt-0.5">{">"}</span>
        <p className="text-slate-400 font-mono leading-relaxed group-hover:text-slate-300 transition-colors">
          {examples}
        </p>
      </div>

      {/* Animated Bottom Line (Visible on Hover) */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    </div>
  );
};

/**
 * Main Projects Section
 * Wraps all project cards with section heading and CTA
 */
const ProjectsSection: React.FC = () => {
  return (
    <Section id="types" grid>
      {/* Section Header */}
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
          <span className="text-brand-500 font-mono text-xl mr-2">02.</span>
          Popular Project Types
        </h2>
        <div className="h-1 w-20 bg-brand-600 rounded-full mx-auto"></div>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
          From web apps to AI/ML solutions, we deliver cutting-edge projects
          tailored to your needs
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* Bottom CTA for Custom Projects */}
      <div className="mt-12 text-center">
        <p className="text-slate-500 font-mono text-sm mb-4">
          // Don't see your project type? We handle custom requests too!
        </p>
        <Button
          href={WHATSAPP_LINK}
          variant="secondary"
          className="inline-flex"
        >
          Discuss Your Project
        </Button>
      </div>
    </Section>
  );
};

export default ProjectsSection;
