/**
 * HeroSection Component
 *
 * The main landing/hero section of the website.
 * Features:
 * - Eye-catching headline with gradient text
 * - Feature summary with visual formula (Code + Docs + PPT = Ready)
 * - Call-to-action button
 * - Interactive code block display (desktop only)
 * - Decorative background with grid pattern and gradient glow
 *
 * Layout: Two-column grid on large screens, stacked on mobile
 */

import React from "react";
import Button from "../ui/Button";
import CodeBlockDisplay from "../ui/CodeBlockDisplay";
import Modal from "../ui/Modal";
import ProjectForm from "./ProjectForm";

const HeroSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <div className="relative pt-20 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-grid">
        {/* Background Gradient Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand-900/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Content */}
            <div className="text-left">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-brand-900/30 border border-brand-500/30 mb-8">
                <span className="w-2 h-2 bg-brand-500 animate-pulse"></span>
                <span className="text-xs font-mono text-brand-400 tracking-wider">
                  SYSTEM_READY
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1] text-white">
                Custom CSE/IT Projects <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-200">
                  Delivered Fast.
                </span>
              </h1>

              {/* Feature Formula Display */}
              <div className="flex flex-wrap gap-2 mb-6 font-mono text-sm text-slate-400">
                <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">
                  Full Code
                </span>
                <span className="text-brand-500">+</span>
                <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">
                  Docs
                </span>
                <span className="text-brand-500">+</span>
                <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">
                  Deployment
                </span>
                <span className="text-brand-500">=</span>
                <span className="text-white font-bold">
                  100% Ready to Submit
                </span>
              </div>

              {/* Description */}
              <p className="text-lg sm:text-xl text-slate-400 mb-6 max-w-lg leading-relaxed">
                Tell us your topic. We build everything end-to-end while you
                focus on your grades.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 mb-8 text-sm">
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  <span>500+ Projects Delivered</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  <span>100% Unique Code</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  <span>On-Time Delivery</span>
                </div>
              </div>

              {/* Call to Action Button */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="text-base sm:text-lg px-8 py-4"
                >
                  Get Your Project Now
                </Button>
              </div>
            </div>

            {/* Right Column: Code Block Display (Desktop Only) */}
            <div className="relative hidden lg:block perspective-1000">
              <div className="transform rotate-y-[-5deg] rotate-x-[5deg] transition-transform hover:rotate-0 duration-500">
                <CodeBlockDisplay />
              </div>
              {/* Decorative Background Glow */}
              <div className="absolute -z-10 -right-10 -bottom-10 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Start Your Project"
      >
        <ProjectForm onSubmit={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

export default HeroSection;
