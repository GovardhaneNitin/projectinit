/**
 * Application Constants
 *
 * Centralized configuration and data for the application.
 * All content, pricing, and feature data is defined here for easy maintenance.
 */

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

/**
 * WhatsApp Contact Link
 * Pre-filled message for customer inquiries
 */
export const WHATSAPP_LINK =
  "https://wa.me/919503072082?text=Hi%2C%20I%20am%20interested%20in%20a%20project%20from%20ProjectInit";

/**
 * Features List
 * Defines all features/benefits displayed in the Features section
 */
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

/**
 * Project Types List
 * Defines different categories of projects offered
 */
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

/**
 * Pricing Tiers
 * Defines all pricing plans with features and cost information
 */
export const PRICING_TIERS: PricingTier[] = [
  {
    id: "basic",
    name: "Basic Mini Project",
    priceRange: "₹500 - ₹1000",
    features: [
      "Full Source Code",
      "Synopsis",
      "Setup Instructions",
      "1 Week Delivery",
    ],
    recommended: false,
  },
  {
    id: "standard",
    name: "Standard Web/App Project",
    priceRange: "₹1500 - ₹3000",
    features: [
      "Full Source Code",
      "Synopsis + Full Documentation",
      "Professional PPT",
      "Project Deployment",
      "Free Minor Changes",
      "1-2 Weeks Delivery",
    ],
    recommended: true,
  },
  {
    id: "premium",
    name: "Premium ML/Full Stack",
    priceRange: "₹3000 - ₹6000",
    features: [
      "Full Source Code",
      "Synopsis + Full Documentation",
      "Research Paper Support",
      "Professional PPT",
      "Project Deployment",
      "One-to-One Project Explanation",
      "Free Revisions & Changes",
      "1-2 Weeks Delivery",
    ],
    recommended: false,
  },
];
