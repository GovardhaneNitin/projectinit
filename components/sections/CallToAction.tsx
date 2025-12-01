/**
 * CallToAction Component
 *
 * Final call-to-action section encouraging users to start their project.
 * Features:
 * - Attention-grabbing headline
 * - Git-themed code snippet for developer appeal
 * - Large prominent CTA button
 * - Response time indicator
 * - Decorative background effects
 */

import React from "react";
import { Hash } from "lucide-react";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import ProjectForm from "./ProjectForm";

const CallToAction: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <section className="py-16 px-4 bg-grid border-t border-slate-900 relative">
        {/* Background Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/10 to-transparent pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Decorative Icon */}
          <div className="inline-block p-4 rounded-full bg-slate-900 border border-slate-800 mb-6">
            <Hash className="w-8 h-8 text-brand-500" />
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Ready to <span className="text-brand-500">commit</span> your
            project?
          </h2>

          {/* Git Command Display - Appeals to Developers */}
          <div className="font-mono text-slate-400 mb-8 max-w-lg mx-auto bg-slate-900/50 p-4 rounded border border-slate-800 inline-block text-left">
            <div className="flex gap-2">
              <span className="text-violet-500">$</span>
              <span>git commit -m "Final Project Submission"</span>
            </div>
            <div className="flex gap-2 mt-2">
              <span className="text-violet-500">$</span>
              <span>git push origin master --force</span>
            </div>
          </div>

          {/* Main CTA Button */}
          <div>
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="primary"
              className="text-lg px-8 py-4 w-full sm:w-auto shadow-[0_0_30px_rgba(139,92,246,0.2)]"
            >
              Send Your Requirement
            </Button>
          </div>

          {/* Response Time Indicator */}
          <p className="mt-6 text-sm text-slate-600 font-mono">
            // Average response time: 10 mins
          </p>
        </div>
      </section>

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

export default CallToAction;
