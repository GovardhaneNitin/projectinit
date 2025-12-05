/**
 * CodeBlockDisplay Component
 *
 * Displays an interactive code block simulating a terminal/editor window.
 * Shows a sample JavaScript class demonstrating the project submission workflow.
 * Features:
 * - MacOS-style window controls (red, yellow, green dots)
 * - Syntax highlighting for JavaScript code
 * - Responsive text sizing
 */

import React from "react";

const CodeBlockDisplay: React.FC = () => {
  return (
    <div className="w-full rounded-lg overflow-hidden border border-slate-800 bg-[#0d1117] shadow-2xl shadow-black/50 font-mono text-xs sm:text-sm">
      {/* Window Controls - MacOS style */}
      <div className="flex items-center px-4 py-2 bg-slate-800/50 border-b border-slate-800 gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        <div className="ml-4 text-slate-500">project_builder.js</div>
      </div>

      {/* Code Content with Syntax Highlighting */}
      <div className="p-4 sm:p-6 overflow-x-auto text-slate-300 leading-relaxed">
        <div>
          <span className="text-purple-400">class</span>{" "}
          <span className="text-yellow-300">ProjectSubmission</span>{" "}
          <span className="text-slate-300">{"{"}</span>
        </div>
        <div className="pl-4">
          <span className="text-blue-400">constructor</span>(topic){" "}
          <span className="text-slate-300">{"{"}</span>
        </div>
        <div className="pl-8">
          <span className="text-purple-400">this</span>.code ={" "}
          <span className="text-green-400">"Complete"</span>;
        </div>
        <div className="pl-8">
          <span className="text-purple-400">this</span>.docs ={" "}
          <span className="text-green-400">"Written"</span>;
        </div>
        <div className="pl-8">
          <span className="text-purple-400">this</span>.deployment ={" "}
          <span className="text-green-400">"Ready to Deploy"</span>;
        </div>
        <div className="pl-8">
          <span className="text-purple-400">this</span>.status ={" "}
          <span className="text-green-400">"Ready to Submit"</span>;
        </div>
        <div className="pl-4">
          <span className="text-slate-300">{"}"}</span>
        </div>
        <br />
        <div className="pl-4">
          <span className="text-blue-400">submit</span>(){" "}
          <span className="text-slate-300">{"{"}</span>
        </div>
        <div className="pl-8">
          <span className="text-purple-400">return</span>{" "}
          <span className="text-orange-400">Grade.A_PLUS</span>;
        </div>
        <div className="pl-4">
          <span className="text-slate-300">{"}"}</span>
        </div>
        <div>
          <span className="text-slate-300">{"}"}</span>
        </div>
        <br />
        <div>
          <span className="text-slate-500">// Start your order</span>
        </div>
        <div>
          <span className="text-purple-400">const</span> studentProject ={" "}
          <span className="text-purple-400">new</span>{" "}
          <span className="text-yellow-300">ProjectSubmission</span>(
          <span className="text-green-400">"Your Topic"</span>);
        </div>
        <div>
          <span className="text-blue-400">console</span>.
          <span className="text-blue-400">log</span>(studentProject.submit());
        </div>
        <div className="mt-2 text-brand-500 animate-pulse">
          &gt; Grade.A_PLUS
        </div>
      </div>
    </div>
  );
};

export default CodeBlockDisplay;
