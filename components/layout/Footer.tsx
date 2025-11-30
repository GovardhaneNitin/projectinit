/**
 * Footer Component
 *
 * Simple footer with copyright information displayed at the bottom of the page.
 */

import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black border-t border-slate-900 text-center font-mono text-xs text-slate-600">
      <div className="max-w-7xl mx-auto px-4">
        <p>
          &copy; {new Date().getFullYear()} ProjectInit. Built for Developers.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
