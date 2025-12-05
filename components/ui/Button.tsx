/**
 * Button Component
 *
 * Reusable button component with multiple style variants.
 * Can be rendered as either a button or a link (when href is provided).
 *
 * Features:
 * - Three visual variants: primary, secondary, outline
 * - Optional arrow icon
 * - Full-width support
 * - External link support with proper security attributes
 * - Hover effects with glow on primary buttons
 */

import React from "react";
import { ArrowRight, Terminal } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the button */
  variant?: "primary" | "secondary" | "outline";
  /** Whether button should take full width of container */
  fullWidth?: boolean;
  /** If provided, renders as a link instead of button */
  href?: string;
  /** Whether to show arrow icon */
  icon?: boolean;
  /** Render as an anchor tag */
  as?: "button" | "a";
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  href,
  icon = true,
  as = "button",
  ...props
}) => {
  // Base styles applied to all button variants
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-6 py-3 font-mono font-semibold transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-md";

  // Variant-specific styles
  const variants = {
    primary:
      "bg-brand-600 border-brand-500 text-white hover:bg-brand-500 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] focus:ring-brand-500",
    secondary:
      "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:border-slate-600 hover:text-white focus:ring-slate-500",
    outline:
      "bg-transparent border-slate-700 text-brand-400 hover:border-brand-500 hover:bg-brand-900/10 focus:ring-brand-500",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  // Content with optional arrow icon
  const Content = () => (
    <>
      {children}
      {icon && <ArrowRight className="w-4 h-4" />}
    </>
  );

  // Render as link if href is provided or as="a"
  if (href || as === "a") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClasses}
        {...(props as any)}
      >
        <Content />
      </a>
    );
  }

  // Otherwise render as button
  return (
    <button className={combinedClasses} {...props}>
      <Content />
    </button>
  );
};

export default Button;
