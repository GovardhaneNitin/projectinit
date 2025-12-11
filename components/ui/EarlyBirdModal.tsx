/**
 * EarlyBirdModal Component
 *
 * Modal for collecting early bird email signups.
 * Features:
 * - Email input with validation
 * - Form submission to Web3Forms service
 * - Loading states and error handling
 * - Success confirmation with auto-close
 * - Sends notifications to nitingovardhane000@gmail.com
 */

import React, { useState } from "react";
import { X, Mail, Loader2 } from "lucide-react";

interface EarlyBirdModalProps {
  /** Controls modal visibility */
  isOpen: boolean;
  /** Callback function to close the modal */
  onClose: () => void;
}

const EarlyBirdModal: React.FC<EarlyBirdModalProps> = ({ isOpen, onClose }) => {
  // State management
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  /**
   * Handles form submission
   * Sends email data to Web3Forms API which forwards to nitingovardhane000@gmail.com
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      // Prepare form data for Web3Forms API
      const formData = new FormData();
      formData.append("access_key", "0ee8cbb5-cdfe-4440-bd05-21cfec4708d4");
      formData.append("subject", "New Early Bird Signup - ProjectInit");
      formData.append("email", email);
      formData.append("to_email", "nitingovardhane000@gmail.com");
      formData.append("from_name", "ProjectInit Early Bird");

      // Submit to Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        // Show success message
        setMessage({
          type: "success",
          text: "🎉 Success! You're on the early bird list!",
        });
        setEmail("");

        // Auto-close modal after 2 seconds
        setTimeout(() => {
          onClose();
          setMessage(null);
        }, 2000);
      } else {
        throw new Error("Failed to send");
      }
    } catch (error) {
      // Show error message
      setMessage({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md animate-in fade-in"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-slate-900 border-2 border-brand-500/50 rounded-2xl max-w-md w-full shadow-2xl shadow-brand-500/20 animate-in zoom-in fade-in duration-200">
        {/* Header */}
        <div className="border-b border-slate-800 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center">
              <Mail className="w-5 h-5 text-brand-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-mono">
                Join Early Bird
              </h2>
              <p className="text-xs text-slate-400">
                Exclusive discounts await
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-sm font-mono font-semibold text-slate-200 mb-2"
            >
              Email Address <span className="text-brand-400">*</span>
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-slate-950 border-2 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium"
              placeholder="you@example.com"
              disabled={isSubmitting}
            />
          </div>

          {/* Message */}
          {message && (
            <div
              className={`mb-4 p-3 rounded-lg text-sm font-medium ${
                message.type === "success"
                  ? "bg-green-500/20 text-green-400 border border-green-500/50"
                  : "bg-red-500/20 text-red-400 border border-red-500/50"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 font-mono font-semibold transition-all duration-300 border-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg bg-brand-600 border-brand-500 text-white hover:bg-brand-500 hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Mail className="w-4 h-4" />
                Join Early Bird List
              </>
            )}
          </button>

          <p className="text-xs text-slate-500 text-center mt-4 font-mono">
            🔒 We respect your privacy. No spam, ever.
          </p>
        </form>
      </div>
    </div>
  );
};

export default EarlyBirdModal;
