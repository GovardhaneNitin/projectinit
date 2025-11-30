/**
 * Section Component
 * 
 * Reusable section wrapper that provides consistent spacing and layout.
 * 
 * Features:
 * - Responsive padding
 * - Optional darker background
 * - Optional grid pattern background
 * - Maximum width container with centering
 * - Support for section IDs (for anchor navigation)
 */

import React from "react";

interface SectionProps {
  /** Optional ID for anchor links (e.g., #features) */
  id?: string;
  /** Additional CSS classes */
  className?: string;
  /** Section content */
  children: React.ReactNode;
  /** Apply darker background color */
  darker?: boolean;
  /** Show grid pattern background */
  grid?: boolean;
}

const Section: React.FC<SectionProps> = ({
  id,
  className = "",
  children,
  darker = false,
  grid = false,
}) => {
  return (
    <section
      id={id}
      className={`py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${
        darker ? "bg-[#050a14]" : "bg-transparent"
      } ${className}`}
    >
      {/* Optional grid pattern background */}
      {grid && (
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none"></div>
      )}
      
      {/* Content container with max width */}
      <div className="max-w-7xl mx-auto relative z-10">{children}</div>
    </section>
  );
};

export default Section;
