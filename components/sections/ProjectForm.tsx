/**
 * ProjectForm Component
 *
 * Form for collecting project requirements from users.
 * Submits data to WhatsApp with pre-filled message.
 * Features:
 * - Name and contact information collection
 * - Project type selection
 * - Detailed requirements textarea
 * - Timeline and budget preferences
 * - Form validation
 */

import React from "react";
import { Send } from "lucide-react";
import Button from "../ui/Button";

interface ProjectFormProps {
  /** Function to call when form is successfully submitted */
  onSubmit?: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    requirements: "",
    timeline: "",
    budget: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create WhatsApp message
    const message = `Hi, I'm interested in a project from ProjectInit!

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Project Type: ${formData.projectType}
Timeline: ${formData.timeline}
Budget Range: ${formData.budget}

Requirements:
${formData.requirements}`;

    const whatsappURL = `https://wa.me/919503072082?text=${encodeURIComponent(
      message
    )}`;

    // Open WhatsApp in new tab
    window.open(whatsappURL, "_blank");

    // Call onSubmit callback if provided
    if (onSubmit) {
      onSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-mono font-semibold text-slate-200 mb-2"
        >
          Full Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3.5 bg-slate-950 border-2 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium"
          placeholder="Enter your full name"
        />
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-mono font-semibold text-slate-200 mb-2"
          >
            Email <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3.5 bg-slate-950 border-2 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-mono font-semibold text-slate-200 mb-2"
          >
            Phone <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3.5 bg-slate-950 border-2 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium"
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
      </div>

      {/* Project Type */}
      <div>
        <label
          htmlFor="projectType"
          className="block text-sm font-mono font-semibold text-slate-200 mb-2"
        >
          Project Type <span className="text-red-400">*</span>
        </label>
        <select
          id="projectType"
          name="projectType"
          required
          value={formData.projectType}
          onChange={handleChange}
          className="w-full px-4 py-3.5 bg-slate-950 border-2 border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium"
        >
          <option value="" className="bg-slate-900">
            Select project type
          </option>
          <option value="Web Development" className="bg-slate-900">
            Web Development (MERN, Django, Laravel)
          </option>
          <option value="App Development" className="bg-slate-900">
            App Development (Flutter, React Native)
          </option>
          <option value="AI/ML" className="bg-slate-900">
            AI/ML (CNN, LLM, Classification)
          </option>
          <option value="DBMS" className="bg-slate-900">
            DBMS + Mini Projects
          </option>
          <option value="Full Stack" className="bg-slate-900">
            Final-Year Full Stack System
          </option>
          <option value="Other" className="bg-slate-900">
            Other / Custom Project
          </option>
        </select>
      </div>

      {/* Timeline & Budget */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="timeline"
            className="block text-sm font-mono font-semibold text-slate-200 mb-2"
          >
            Timeline <span className="text-red-400">*</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            required
            value={formData.timeline}
            onChange={handleChange}
            className="w-full px-4 py-3.5 bg-slate-950 border-2 border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium"
          >
            <option value="" className="bg-slate-900">
              Select timeline
            </option>
            <option value="1 week" className="bg-slate-900">
              1 Week
            </option>
            <option value="2 weeks" className="bg-slate-900">
              2 Weeks
            </option>
            <option value="3-4 weeks" className="bg-slate-900">
              3-4 Weeks
            </option>
            <option value="1+ month" className="bg-slate-900">
              1+ Month
            </option>
          </select>
        </div>
        <div>
          <label
            htmlFor="budget"
            className="block text-sm font-mono font-semibold text-slate-200 mb-2"
          >
            Budget Range <span className="text-red-400">*</span>
          </label>
          <select
            id="budget"
            name="budget"
            required
            value={formData.budget}
            onChange={handleChange}
            className="w-full px-4 py-3.5 bg-slate-950 border-2 border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium"
          >
            <option value="" className="bg-slate-900">
              Select budget
            </option>
            <option value="₹500 - ₹1000" className="bg-slate-900">
              ₹500 - ₹1000
            </option>
            <option value="₹1500 - ₹3000" className="bg-slate-900">
              ₹1500 - ₹3000
            </option>
            <option value="₹3000 - ₹6000" className="bg-slate-900">
              ₹3000 - ₹6000
            </option>
            <option value="₹6000+" className="bg-slate-900">
              ₹6000+
            </option>
          </select>
        </div>
      </div>

      {/* Requirements */}
      <div>
        <label
          htmlFor="requirements"
          className="block text-sm font-mono font-semibold text-slate-200 mb-2"
        >
          Project Requirements <span className="text-red-400">*</span>
        </label>
        <textarea
          id="requirements"
          name="requirements"
          required
          value={formData.requirements}
          onChange={handleChange}
          rows={6}
          className="w-full px-4 py-3.5 bg-slate-950 border-2 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all resize-none font-medium leading-relaxed"
          placeholder="Describe your project requirements, features needed, tech stack preferences, etc."
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 font-mono font-bold text-lg transition-all duration-300 border-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg bg-brand-600 border-brand-500 text-white hover:bg-brand-500 hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] focus:ring-brand-500 transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Send className="w-5 h-5" />
          Send via WhatsApp
        </button>
        <p className="text-xs text-slate-500 text-center mt-4 font-mono">
          🔒 Your details will be sent directly to our WhatsApp
        </p>
      </div>
    </form>
  );
};

export default ProjectForm;
