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
        {/* Pulse ring - single subtle animation */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-40"></div>

        {/* Main button - smaller and more refined */}
        <div className="relative w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Tooltip - smaller and cleaner */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap border border-slate-700">
          Chat on WhatsApp
          <div className="absolute top-full right-4 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-transparent border-t-slate-900"></div>
        </div>
      </div>
    </a>
  );
};

export default WhatsAppButton;
