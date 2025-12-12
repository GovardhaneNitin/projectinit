/**
 * ComparisonTable Component
 *
 * Comparison table showing advantages of choosing ProjectInit
 * vs DIY or other services.
 */

import React from "react";
import Section from "../ui/Section";
import { Check, X, Minus } from "lucide-react";

interface ComparisonRow {
  feature: string;
  us: boolean | string;
  diy: boolean | string;
  others: boolean | string;
}

const comparisonData: ComparisonRow[] = [
  {
    feature: "Customized Delivery",
    us: "Per your deadline",
    diy: "30-60 days",
    others: "15-30 days",
  },
  {
    feature: "Complete Documentation",
    us: true,
    diy: false,
    others: "partial",
  },
  {
    feature: "100% Original Code",
    us: true,
    diy: true,
    others: "partial",
  },
  {
    feature: "Live Deployment",
    us: true,
    diy: false,
    others: false,
  },
  {
    feature: "Free Revisions",
    us: true,
    diy: true,
    others: "paid",
  },
  {
    feature: "Technical Support",
    us: "24/7",
    diy: false,
    others: "limited",
  },
  {
    feature: "Project Presentation",
    us: true,
    diy: false,
    others: false,
  },
  {
    feature: "Code Quality",
    us: "production-ready",
    diy: "varies",
    others: "basic",
  },
];

const CellContent: React.FC<{ value: boolean | string }> = ({ value }) => {
  if (value === true) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center">
          <Check className="w-4 h-4 text-brand-500" />
        </div>
      </div>
    );
  }

  if (value === false) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center">
          <X className="w-4 h-4 text-slate-600" />
        </div>
      </div>
    );
  }

  if (value === "partial" || value === "limited" || value === "paid") {
    return (
      <div className="flex items-center justify-center">
        <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center">
          <Minus className="w-4 h-4 text-yellow-600" />
        </div>
      </div>
    );
  }

  return <span className="text-xs font-mono text-slate-400">{value}</span>;
};

const ComparisonTable: React.FC = () => {
  return (
    <Section id="comparison" darker className="border-t border-slate-900">
      {/* Section Header */}
      <div className="mb-16 text-center relative">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl"></div>

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            <span className="text-brand-500 font-mono text-xl mr-2">05.</span>
            Why Choose Us
          </h2>

          {/* Enhanced Underline with Animation */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-gradient-to-r from-transparent to-brand-500"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-l from-transparent to-brand-500"></div>
          </div>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            See how we compare against DIY and other services
          </p>

          {/* Decorative Code Comment */}
          <p className="text-brand-500/60 font-mono text-xs mt-3">
            {"// Clear advantages ↓"}
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-800/50">
            <div className="p-4 font-mono text-xs text-slate-500">Feature</div>
            <div className="p-4 text-center border-l border-slate-700">
              <div className="font-bold text-brand-400 mb-1">ProjectInit</div>
              <div className="text-xs text-slate-500 font-mono">// us</div>
            </div>
            <div className="p-4 text-center border-l border-slate-700">
              <div className="font-bold text-slate-400 mb-1">DIY</div>
              <div className="text-xs text-slate-500 font-mono">
                // yourself
              </div>
            </div>
            <div className="p-4 text-center border-l border-slate-700">
              <div className="font-bold text-slate-400 mb-1">Others</div>
              <div className="text-xs text-slate-500 font-mono">
                // freelancers
              </div>
            </div>
          </div>

          {/* Table Rows */}
          {comparisonData.map((row, index) => (
            <div
              key={index}
              className={`grid grid-cols-4 border-b border-slate-800 last:border-b-0 hover:bg-slate-800/30 transition-colors ${
                index % 2 === 0 ? "bg-slate-900/20" : ""
              }`}
            >
              <div className="p-4 flex items-center">
                <span className="text-sm text-slate-300">{row.feature}</span>
              </div>
              <div className="p-4 flex items-center justify-center border-l border-slate-700 bg-brand-500/5">
                <CellContent value={row.us} />
              </div>
              <div className="p-4 flex items-center justify-center border-l border-slate-700">
                <CellContent value={row.diy} />
              </div>
              <div className="p-4 flex items-center justify-center border-l border-slate-700">
                <CellContent value={row.others} />
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center gap-6 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <Check className="w-3 h-3 text-brand-500" />
            <span>Included</span>
          </div>
          <div className="flex items-center gap-2">
            <Minus className="w-3 h-3 text-yellow-600" />
            <span>Partial/Limited</span>
          </div>
          <div className="flex items-center gap-2">
            <X className="w-3 h-3 text-slate-600" />
            <span>Not Available</span>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ComparisonTable;
