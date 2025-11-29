import React from "react";

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  darker?: boolean;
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
      {grid && (
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none"></div>
      )}
      <div className="max-w-7xl mx-auto relative z-10">{children}</div>
    </section>
  );
};

export default Section;
