/**
 * Navbar Component
 *
 * Main navigation bar that appears at the top of the page.
 * Features:
 * - Fixed position with glassmorphism effect
 * - Responsive mobile menu
 * - Brand logo with animated cursor
 * - Navigation links to different sections
 * - Call-to-action button
 */

import React from "react";
import { Menu, X, Terminal } from "lucide-react";
import Button from "../ui/Button";
import { WHATSAPP_LINK } from "../../constants";

const Navbar: React.FC = () => {
  // State to control mobile menu visibility
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  // Add scroll listener to detect when user scrolls
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(targetId);

    if (element) {
      const offset = 80; // Offset for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          isScrolled
            ? "top-4 w-[95%] max-w-5xl rounded-2xl glass shadow-lg shadow-black/20 border border-slate-800/50"
            : "top-0 w-full rounded-none bg-transparent border-b border-slate-900"
        }`}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 bg-slate-900 border border-slate-700 rounded-lg flex items-center justify-center text-brand-500 group-hover:border-brand-500 transition-colors">
                <Terminal className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-mono tracking-tighter text-slate-100">
                Project<span className="text-brand-500">Init</span>
                <span className="animate-cursor text-brand-500">_</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-8">
                <a
                  href="#features"
                  onClick={(e) => handleSmoothScroll(e, "features")}
                  className="text-slate-400 hover:text-brand-400 font-mono text-sm hover:underline decoration-brand-500/50 underline-offset-4 transition-all"
                >
                  Features
                </a>
                <a
                  href="#types"
                  onClick={(e) => handleSmoothScroll(e, "types")}
                  className="text-slate-400 hover:text-brand-400 font-mono text-sm hover:underline decoration-brand-500/50 underline-offset-4 transition-all"
                >
                  Projects
                </a>
                <a
                  href="#pricing"
                  onClick={(e) => handleSmoothScroll(e, "pricing")}
                  className="text-slate-400 hover:text-brand-400 font-mono text-sm hover:underline decoration-brand-500/50 underline-offset-4 transition-all"
                >
                  Pricing
                </a>
                <Button
                  as="a"
                  href={WHATSAPP_LINK}
                  variant="primary"
                  className="!px-4 !py-2 text-xs uppercase tracking-wider"
                  icon={false}
                >
                  Start_Project
                </Button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="block h-6 w-6" />
                ) : (
                  <Menu className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 font-mono">
              <a
                href="#features"
                onClick={(e) => {
                  handleSmoothScroll(e, "features");
                  setIsOpen(false);
                }}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
              >
                Features
              </a>
              <a
                href="#types"
                onClick={(e) => {
                  handleSmoothScroll(e, "types");
                  setIsOpen(false);
                }}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
              >
                Projects
              </a>
              <a
                href="#pricing"
                onClick={(e) => {
                  handleSmoothScroll(e, "pricing");
                  setIsOpen(false);
                }}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
              >
                Pricing
              </a>
              <div className="mt-4 px-3">
                <Button
                  as="a"
                  href={WHATSAPP_LINK}
                  onClick={() => setIsOpen(false)}
                  fullWidth
                >
                  START_PROJECT
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
