import React from "react";
import {
  Menu,
  X,
  CheckCircle2,
  Terminal,
  Cpu,
  Code2,
  Database,
  Globe,
  Smartphone,
  Layers,
  ArrowRight,
  Hash,
} from "lucide-react";
import {
  FEATURES,
  PROJECT_TYPES,
  PRICING_TIERS,
  WHATSAPP_LINK,
} from "./constants";
import Button from "./components/Button";
import Section from "./components/Section";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-slate-900 border border-slate-700 rounded-lg flex items-center justify-center text-brand-500 group-hover:border-brand-500 transition-colors">
              <Terminal className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold font-mono tracking-tighter text-slate-100">
              Project<span className="text-brand-500">Init</span>
              <span className="animate-cursor text-brand-500">_</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <a
                href="#features"
                className="text-slate-400 hover:text-brand-400 font-mono text-sm hover:underline decoration-brand-500/50 underline-offset-4 transition-all"
              >
                Features
              </a>
              <a
                href="#types"
                className="text-slate-400 hover:text-brand-400 font-mono text-sm hover:underline decoration-brand-500/50 underline-offset-4 transition-all"
              >
                Projects
              </a>
              <a
                href="#pricing"
                className="text-slate-400 hover:text-brand-400 font-mono text-sm hover:underline decoration-brand-500/50 underline-offset-4 transition-all"
              >
                Pricing
              </a>
              <Button
                href={WHATSAPP_LINK}
                variant="primary"
                className="!px-4 !py-2 text-xs uppercase tracking-wider"
                icon={false}
              >
                Start_Project
              </Button>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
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

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 font-mono">
            <a
              href="#features"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
            >
              Features
            </a>
            <a
              href="#types"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
            >
              Projects
            </a>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
            >
              Pricing
            </a>
            <div className="mt-4 px-3">
              <Button href={WHATSAPP_LINK} fullWidth>
                START_PROJECT
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const CodeBlockDisplay = () => {
  return (
    <div className="w-full rounded-lg overflow-hidden border border-slate-800 bg-[#0d1117] shadow-2xl shadow-black/50 font-mono text-xs sm:text-sm">
      {/* Window Controls */}
      <div className="flex items-center px-4 py-2 bg-slate-800/50 border-b border-slate-800 gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        <div className="ml-4 text-slate-500">project_builder.js</div>
      </div>
      {/* Code Content */}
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
          <span className="text-purple-400">this</span>.ppt ={" "}
          <span className="text-green-400">"Designed"</span>;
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

const HeroSection: React.FC = () => {
  return (
    <div className="relative pt-20 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-grid">
      {/* Radical Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand-900/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-brand-900/30 border border-brand-500/30 mb-8">
              <span className="w-2 h-2 bg-brand-500 animate-pulse"></span>
              <span className="text-xs font-mono text-brand-400 tracking-wider">
                SYSTEM_READY
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1] text-white">
              Custom CSE/IT Projects <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-200">
                Delivered Fast.
              </span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-6 font-mono text-sm text-slate-400">
              <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">
                Full Code
              </span>
              <span className="text-brand-500">+</span>
              <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">
                Docs
              </span>
              <span className="text-brand-500">+</span>
              <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">
                PPT
              </span>
              <span className="text-brand-500">=</span>
              <span className="text-white font-bold">100% Ready to Submit</span>
            </div>

            <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-lg leading-relaxed">
              Tell us your topic. We build everything end-to-end while you focus
              on your grades.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                href={WHATSAPP_LINK}
                className="text-base sm:text-lg px-8 py-4"
              >
                Get Your Project Now
              </Button>
            </div>
          </div>

          <div className="relative hidden lg:block perspective-1000">
            <div className="transform rotate-y-[-5deg] rotate-x-[5deg] transition-transform hover:rotate-0 duration-500">
              <CodeBlockDisplay />
            </div>
            {/* Decorative Background Elements */}
            <div className="absolute -z-10 -right-10 -bottom-10 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 font-sans selection:bg-brand-500/30">
      <Navbar />

      <main>
        <HeroSection />

        {/* Section 2: What You Get */}
        <Section id="features" darker className="border-t border-slate-900">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
              <span className="text-brand-500 font-mono text-xl mr-2">01.</span>
              What You Get
            </h2>
            <div className="h-1 w-20 bg-brand-600 rounded-full mx-auto"></div>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Everything you need for a complete project submission, delivered
              with precision and care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="group relative p-6 bg-slate-900/50 border border-slate-800 hover:border-brand-500/50 transition-all duration-300 rounded-sm overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-brand-400 group-hover:text-white group-hover:bg-brand-600 transition-colors">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-600 group-hover:text-brand-500/70">
                    .feat-{feature.id}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 3: Popular Project Types */}
        <Section id="types" grid>
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
              <span className="text-brand-500 font-mono text-xl mr-2">02.</span>
              Popular Project Types
            </h2>
            <div className="h-1 w-20 bg-brand-600 rounded-full mx-auto"></div>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              From web apps to AI/ML solutions, we deliver cutting-edge projects
              tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECT_TYPES.map((type, idx) => (
              <div
                key={type.id}
                className="group relative bg-gradient-to-br from-slate-900/90 to-slate-900/50 border border-slate-800 hover:border-brand-500/50 rounded-xl p-6 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-500/10"
              >
                {/* Number Badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 text-xs font-mono group-hover:bg-brand-500 group-hover:text-black group-hover:border-brand-400 transition-all">
                  {idx + 1}
                </div>

                {/* Icon */}
                <div className="mb-4 w-12 h-12 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-400 group-hover:bg-brand-500 group-hover:text-black group-hover:border-brand-400 group-hover:scale-110 transition-all duration-300">
                  <type.icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
                  {type.title}
                </h3>

                {/* Tech Stack */}
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-slate-500 font-mono mt-0.5">{">"}</span>
                  <p className="text-slate-400 font-mono leading-relaxed group-hover:text-slate-300 transition-colors">
                    {type.examples}
                  </p>
                </div>

                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-slate-500 font-mono text-sm mb-4">
              // Don't see your project type? We handle custom requests too!
            </p>
            <Button
              href={WHATSAPP_LINK}
              variant="secondary"
              className="inline-flex"
            >
              Discuss Your Project
            </Button>
          </div>
        </Section>

        {/* Section 4: Pricing */}
        <Section id="pricing" darker className="border-t border-slate-900">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
              <span className="text-brand-500 font-mono text-xl block mb-2">
                03. Pricing Guide
              </span>
            </h2>
            <p className="text-slate-400">
              Transparent pricing based on project complexity and requirements.
              Each project is unique, and costs are determined by scope and
              features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`relative flex flex-col p-1 rounded-xl transition-all duration-300 ${
                  tier.recommended
                    ? "bg-gradient-to-b from-brand-500 to-brand-900 shadow-2xl shadow-brand-900/20 transform md:-translate-y-4"
                    : "bg-slate-800 border border-slate-700 hover:border-slate-600"
                }`}
              >
                <div
                  className={`h-full w-full rounded-lg p-6 flex flex-col ${
                    tier.recommended ? "bg-slate-900" : "bg-slate-950"
                  }`}
                >
                  {tier.recommended && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 bg-brand-500 text-black text-[10px] font-bold uppercase px-3 py-1 rounded-sm tracking-widest shadow-lg">
                      Recommended
                    </div>
                  )}

                  <h3 className="text-lg font-bold text-white mb-1">
                    {tier.name}
                  </h3>
                  <div className="text-2xl font-mono font-bold text-brand-400 mb-6 pb-6 border-b border-slate-800">
                    {tier.priceRange}
                  </div>

                  <ul className="space-y-4 mb-8 flex-1">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2
                          className={`w-4 h-4 flex-shrink-0 mt-1 ${
                            tier.recommended
                              ? "text-brand-500"
                              : "text-slate-600"
                          }`}
                        />
                        <span className="text-sm text-slate-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    href={WHATSAPP_LINK}
                    variant={tier.recommended ? "primary" : "secondary"}
                    fullWidth
                    className={
                      tier.recommended ? "shadow-lg shadow-brand-500/20" : ""
                    }
                    icon={false}
                  >
                    Get_Quote
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 5: CTA */}
        <section className="py-16 px-4 bg-grid border-t border-slate-900 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/10 to-transparent pointer-events-none"></div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-block p-4 rounded-full bg-slate-900 border border-slate-800 mb-6">
              <Hash className="w-8 h-8 text-brand-500" />
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
              Ready to <span className="text-brand-500">commit</span> your
              project?
            </h2>

            <div className="font-mono text-slate-400 mb-8 max-w-lg mx-auto bg-slate-900/50 p-4 rounded border border-slate-800 inline-block text-left">
              <div className="flex gap-2">
                <span className="text-green-500">$</span>
                <span>git commit -m "Final Project Submission"</span>
              </div>
              <div className="flex gap-2 mt-2">
                <span className="text-green-500">$</span>
                <span>git push origin master --force</span>
              </div>
            </div>

            <div>
              <Button
                href={WHATSAPP_LINK}
                variant="primary"
                className="text-lg px-8 py-4 w-full sm:w-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]"
              >
                Send Your Requirement → WhatsApp
              </Button>
            </div>

            <p className="mt-6 text-sm text-slate-600 font-mono">
              // Average response time: 10 mins
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 bg-black border-t border-slate-900 text-center font-mono text-xs text-slate-600">
          <div className="max-w-7xl mx-auto px-4">
            <p>
              &copy; {new Date().getFullYear()} ProjectInit. Built for
              Developers.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
