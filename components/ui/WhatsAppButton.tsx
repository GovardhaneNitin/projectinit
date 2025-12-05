/**
 * WhatsAppButton Component
 *
 * Floating WhatsApp button for instant contact.
 * Features:
 * - Fixed position bottom-right
 * - Pulse animation
 * - Opens WhatsApp chat directly
 */

import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "../../constants";

const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Button */}
      <div className="relative">
        {/* Pulse rings */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
        <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse"></div>

        {/* Main button */}
        <div className="relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          <MessageCircle className="w-7 h-7 text-white" />
        </div>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-lg whitespace-nowrap border border-slate-700">
          Chat with us on WhatsApp
          <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
        </div>
      </div>
    </a>
  );
};

export default WhatsAppButton;
