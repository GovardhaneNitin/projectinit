import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  href?: string;
  icon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  href,
  icon = true,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 font-mono font-semibold transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-md";
  
  const variants = {
    primary: "bg-brand-600 border-brand-500 text-white hover:bg-brand-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] focus:ring-brand-500",
    secondary: "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:border-slate-600 hover:text-white focus:ring-slate-500",
    outline: "bg-transparent border-slate-700 text-brand-400 hover:border-brand-500 hover:bg-brand-900/10 focus:ring-brand-500",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  const Content = () => (
    <>
      {children}
      {icon && <ArrowRight className="w-4 h-4" />}
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={combinedClasses}
      >
        <Content />
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      <Content />
    </button>
  );
};

export default Button;