/**
 * ProjectDemos Component
 *
 * Showcases live demo projects delivered to clients.
 * Displays selected project examples with screenshots and live links.
 *
 * Features:
 * - Project cards with images
 * - Live demo links
 * - Hover effects
 * - Responsive grid layout
 */

import React from "react";
import Section from "../ui/Section";
import { ExternalLink, Rocket } from "lucide-react";

interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
  liveUrl: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: "chat-vercel",
    name: "AI Chat Application",
    description:
      "Modern AI-powered chat interface with real-time responses and sleek UI design",
    image: "/images/chat.png",
    liveUrl: "https://chat.vercel.ai",
    tags: ["AI/ML", "React", "LLM-Based"],
  },
  {
    id: "keofi",
    name: "Keofi Portfolio",
    description:
      "Creative portfolio website with smooth animations and modern design aesthetics",
    image: "/images/keofi.png",
    liveUrl: "https://codewithsadee.github.io/keofi",
    tags: ["Portfolio", "JavaScript", "Web Development"],
  },
  {
    id: "shofy",
    name: "Shofy E-commerce",
    description:
      "Full-featured e-commerce platform with cart, checkout, and product management",
    image: "/images/shofy.png",
    liveUrl: "https://shofy.reactbd.com",
    tags: ["E-commerce", "MERN Stack", "React"],
  },
  {
    id: "queue",
    name: "Queue Task Manager",
    description:
      "Collaborative task management application with real-time updates and team features",
    image: "/images/queue.png",
    liveUrl: "https://queue-task-management-application.vercel.app",
    tags: ["Full-Stack", "Database", "Next.js"],
  },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="group relative bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-brand-500/50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/10 hover:-translate-y-2">
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-slate-800">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

        {/* Live Demo Button */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 px-3 py-1.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
        >
          <ExternalLink className="w-3 h-3" />
          <span>Live Demo</span>
        </a>
      </div>

      {/* Project Info */}
      <div className="p-5">
        {/* Project Name */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-400 transition-colors">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-xs text-slate-400 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom Link */}
        <div className="mt-4 pt-4 border-t border-slate-800">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-500 hover:text-brand-400 text-sm font-mono flex items-center gap-2 transition-colors"
          >
            <span>View Live →</span>
          </a>
        </div>
      </div>
    </div>
  );
};

const ProjectDemos: React.FC = () => {
  return (
    <Section id="demos" className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center relative">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            <span className="text-brand-500 font-mono text-xl mr-2">04.</span>
            Project Demos
          </h2>

          {/* Enhanced Underline with Animation */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
          </div>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            Live examples of projects we've delivered to our clients
          </p>

          {/* Decorative Code Comment */}
          <p className="text-brand-500/60 font-mono text-xs mt-3">
            {"// Just a few selected demos ↓"}
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Bottom Note */}
      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-full font-mono text-xs text-slate-500">
          <Rocket className="w-3.5 h-3.5 text-brand-500" />
          <span>
            These are just a few examples. We have many more projects in our
            portfolio
          </span>
        </div>
      </div>
    </Section>
  );
};

export default ProjectDemos;
