/**
 * Modal Component
 *
 * A reusable modal dialog component with backdrop and close functionality.
 * Features:
 * - Backdrop overlay with click-to-close
 * - Close button with icon
 * - Smooth fade-in animation
 * - Centered content
 */

import React from "react";
import { X } from "lucide-react";

interface ModalProps {
  /** Whether the modal is currently open */
  isOpen: boolean;
  /** Function to call when modal should be closed */
  onClose: () => void;
  /** Modal content */
  children: React.ReactNode;
  /** Optional title for the modal */
  title?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title }) => {
  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-slate-900 border-2 border-slate-700 rounded-2xl max-w-3xl w-full my-8 shadow-2xl shadow-black/50 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900 border-b-2 border-slate-800 px-6 py-5 flex items-center justify-between rounded-t-2xl">
          {title && (
            <h2 className="text-2xl font-bold text-white font-mono flex items-center gap-2">
              <span className="text-brand-500">&lt;/&gt;</span>
              {title}
            </h2>
          )}
          <button
            onClick={onClose}
            className="ml-auto p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 max-h-[calc(90vh-120px)] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
