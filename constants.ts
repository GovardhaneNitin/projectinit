import {
  Code2,
  Rocket,
  FileText,
  Presentation,
  RefreshCcw,
  Clock,
  Smartphone,
  Cpu,
  Database,
  Layers,
  Globe,
} from "lucide-react";
import { Feature, PricingTier, ProjectType } from "./types";

export const WHATSAPP_LINK =
  "https://wa.me/919503072082?text=Hi%2C%20I%20am%20interested%20in%20a%20project%20from%20ProjectInit";

export const FEATURES: Feature[] = [
  {
    id: "source-code",
    title: "Full source code",
    description:
      "Complete, clean, and commented codebase ready for inspection.",
    icon: Code2,
  },
  {
    id: "deployment",
    title: "Deployment (web/app/ML)",
    description: "We handle the environment setup and hosting configuration.",
    icon: Rocket,
  },
  {
    id: "docs",
    title: "Synopsis + full documentation",
    description:
      "SRS, System Design, Data Flow Diagrams, and final report included.",
    icon: FileText,
  },
  {
    id: "ppt",
    title: "PPT + viva questions",
    description:
      "Professional slides and a curated list of expected viva questions.",
    icon: Presentation,
  },
  {
    id: "changes",
    title: "Free minor changes",
    description:
      "Post-delivery adjustments to ensure it meets your exact needs.",
    icon: RefreshCcw,
  },
  {
    id: "delivery",
    title: "Delivery in 2–5 days",
    description: "Rapid turnaround time so you never miss a deadline.",
    icon: Clock,
  },
];

export const PROJECT_TYPES: ProjectType[] = [
  {
    id: "web",
    title: "Web Dev",
    examples: "MERN, Django, Laravel",
    icon: Globe,
  },
  {
    id: "app",
    title: "App Dev",
    examples: "Flutter, React Native",
    icon: Smartphone,
  },
  {
    id: "ai",
    title: "AI/ML",
    examples: "CNN, LLM, classification, clustering",
    icon: Cpu,
  },
  {
    id: "dbms",
    title: "DBMS + mini projects",
    examples: "SQL queries, normalization, database management systems",
    icon: Database,
  },
  {
    id: "fullstack",
    title: "Final-year full-stack systems",
    examples: "End-to-end enterprise applications with complex logic",
    icon: Layers,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "basic",
    name: "Basic Mini Project",
    priceRange: "Starting from ₹500",
    features: [
      "Core Source Code",
      "Basic Synopsis",
      "Setup Instructions",
      "Standard Delivery",
    ],
    recommended: false,
  },
  {
    id: "standard",
    name: "Standard Web/App Project",
    priceRange: "Starting from ₹1500",
    features: [
      "Full Source Code",
      "Complete Documentation",
      "PPT + Viva Q&A",
      "Deployment Assistance",
      "Priority Support",
    ],
    recommended: true,
  },
  {
    id: "premium",
    name: "Premium ML/Full Stack",
    priceRange: "Starting from ₹3000",
    features: [
      "Advanced Algorithms/AI",
      "Research Paper Support",
      "Full Docs + PPT + Video",
      "Live Code Explanation",
      "Express 48h Delivery",
    ],
    recommended: false,
  },
];
