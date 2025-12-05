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
  ShieldCheck,
  LifeBuoy,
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
    title: "Complete Source Code",
    description:
      "Fully functional, well-documented codebase with clear comments and best practices.",
    icon: Code2,
  },
  {
    id: "deployment",
    title: "Live Deployment Included",
    description:
      "Your project hosted and running live, ready to demo instantly.",
    icon: Rocket,
  },
  {
    id: "docs",
    title: "Complete Documentation Package",
    description:
      "Synopsis, DFD, System Design, ER Diagrams, and comprehensive final report.",
    icon: FileText,
  },
  {
    id: "unique",
    title: "100% Unique Project Guarantee",
    description:
      "Every project is custom-built from scratch with no templates or plagiarism.",
    icon: ShieldCheck,
  },
  {
    id: "changes",
    title: "Free Revisions & Adjustments",
    description:
      "Unlimited minor changes post-delivery to match your requirements perfectly.",
    icon: RefreshCcw,
  },
  {
    id: "delivery",
    title: "7-Day Post-Submission Support",
    description:
      "Get expert assistance and troubleshooting for a full week after delivery.",
    icon: LifeBuoy,
  },
];

/**
 * Project Types List
 * Defines different categories of projects offered
 */
export const PROJECT_TYPES: ProjectType[] = [
  {
    id: "web",
    title: "Web Development",
    examples: "MERN Stack, LAMP Stack, E-commerce Sites, Portfolio Websites",
    icon: Globe,
  },
  {
    id: "app",
    title: "Mobile App Development",
    examples: "React Native, Flutter, CRUD Apps, Authentication Systems",
    icon: Smartphone,
  },
  {
    id: "ai",
    title: "AI/ML Projects",
    examples:
      "Image Classification, Prediction Models, LLM-Based Apps, Data Analysis",
    icon: Cpu,
  },
  {
    id: "dbms",
    title: "Database & Backend Systems",
    examples:
      "SQL Projects, Database Design, Normalization, Management Systems",
    icon: Database,
  },
  {
    id: "fullstack",
    title: "Final Year Premium Projects",
    examples: "Full-Stack Systems, Enterprise Apps, Advanced Architectures",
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
