/**
 * FAQ Component
 *
 * Frequently Asked Questions section to address common concerns.
 * Reduces friction and builds trust with potential customers.
 */

import React, { useState } from "react";
import Section from "../ui/Section";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How long does it take to complete a project?",
    answer:
      "Delivery time is fully customized based on your deadline and project complexity. Whether you need it in 2 days or 2 weeks, we adapt to your timeline. Share your deadline, and we'll deliver on time with regular progress updates.",
  },
  {
    question: "Is the code 100% original and plagiarism-free?",
    answer:
      "Yes! Every project is built from scratch specifically for you. We guarantee 100% original code with no templates or copied content. You'll receive unique, production-ready code.",
  },
  {
    question: "What documentation is included?",
    answer:
      "Complete documentation package includes: Synopsis, System Design Document, Data Flow Diagrams (DFD), ER Diagrams, UML Diagrams, Screenshots, Final Project Report, and Code Comments.",
  },
  {
    question: "Do you provide source code and deployment?",
    answer:
      "Yes! You get complete source code with full ownership rights. We also provide live deployment on platforms like Vercel, Netlify, AWS, or your preferred hosting with complete setup instructions.",
  },
  {
    question: "Are revisions included?",
    answer:
      "Absolutely! We offer free revisions to ensure the project meets your requirements perfectly. Minor changes and bug fixes are always included at no extra cost.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, Bank Transfer, PayPal, and other digital payment methods. Payment terms: 50% advance to start, 50% upon delivery. Milestone-based payment available for large projects.",
  },
  {
    question: "Can you work with my specific tech stack?",
    answer:
      "Yes! We work with all major technologies including MERN, MEAN, Django, Flask, React Native, Flutter, Android, AI/ML (Python), and more. Just share your requirements.",
  },
  {
    question: "Will my project information be kept confidential?",
    answer:
      "100% confidential! We never share your project details or code with anyone. We can sign an NDA if required. Your privacy and security are our top priorities.",
  },
  {
    question: "What if I need help after project delivery?",
    answer:
      "We provide ongoing technical support after delivery. Free support for bug fixes and deployment issues. We're available via WhatsApp for quick assistance anytime.",
  },
  {
    question: "Can you help with project presentation/demo?",
    answer:
      "Yes! We provide project presentation materials and can guide you on how to present effectively. We ensure you understand the project thoroughly for your demo or viva.",
  },
];

const FAQAccordion: React.FC<{ faq: FAQItem; index: number }> = ({
  faq,
  index,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-brand-500/50 rounded-lg overflow-hidden transition-all duration-300">
      {/* Question Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-start justify-between gap-4 text-left hover:bg-slate-800/30 transition-colors group"
      >
        <div className="flex items-start gap-3 flex-1">
          <span className="flex-shrink-0 w-6 h-6 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-400 text-xs font-mono group-hover:border-brand-500/50 transition-colors">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-white font-medium text-sm leading-relaxed">
            {faq.question}
          </span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-brand-500" : ""
          }`}
        />
      </button>

      {/* Answer Content */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pl-14">
            <p className="text-slate-400 text-sm leading-relaxed">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <Section id="faq" className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center relative">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            <span className="text-brand-500 font-mono text-xl mr-2">08.</span>
            Frequently Asked Questions
          </h2>

          {/* Enhanced Underline with Animation */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
          </div>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            Got questions? We've got answers to help you get started
          </p>

          {/* Decorative Code Comment */}
          <p className="text-brand-500/60 font-mono text-xs mt-3">
            {"// Click to expand ↓"}
          </p>
        </div>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <FAQAccordion key={index} faq={faq} index={index} />
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <p className="text-slate-400 text-sm mb-3">Still have questions?</p>
        <a
          href="https://wa.me/919503072082?text=Hi%2C%20I%20have%20a%20question%20about%20ProjectInit"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 border border-slate-800 hover:border-brand-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 font-mono text-sm"
        >
          <span>Contact us on WhatsApp</span>
          <span className="text-brand-500">→</span>
        </a>
      </div>
    </Section>
  );
};

export default FAQ;
