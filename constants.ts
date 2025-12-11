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
    id: "docs",
    title: "Complete Documentation",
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
    id: "portfolio",
    title: "Create your personalized portfolio website",
    description:
      "Stand out with a professional portfolio showcasing your projects and skills.",
    icon: Globe,
  },
  {
    id: "hackathon",
    title: "Projects for your hackathon",
    description:
      "Get innovative project ideas and implementations ready for hackathons.",
    icon: Layers,
  },
  {
    id: "deployment",
    title: "Live Deployment",
    description:
      "Your project hosted and running live, ready to demo instantly.",
    icon: Rocket,
  },
];

/**
 * Project Types List
 * Defines different categories of projects offered
 */
export const PROJECT_TYPES: ProjectType[] = [
  {
    id: "fullstack",
    title: "Final Year Major Project",
    examples: "Full-Stack Systems, Enterprise Apps, Advanced Architectures",
    icon: Layers,
  },
  {
    id: "web",
    title: "Web Development",
    examples: "MERN Stack, LAMP Stack, E-commerce Sites, Portfolio Websites",
    icon: Globe,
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
    id: "app",
    title: "Mobile App Development",
    examples: "React Native, Flutter, CRUD Apps, Authentication Systems",
    icon: Smartphone,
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
    priceRange: "₹999",
    features: [
      "Full Source Code",
      "Synopsis",
      "Setup Instructions",
      "Customized Delivery",
    ],
    recommended: false,
  },
  {
    id: "standard",
    name: "Standard Web/App Project",
    priceRange: "₹2000 - ₹3000",
    features: [
      "Full Source Code",
      "Synopsis + Full Documentation",
      "Professional PPT",
      "Project Deployment",
      "Free Minor Changes",
      "Customized Delivery",
    ],
    recommended: true,
  },
  {
    id: "premium",
    name: "Premium Full Stack Projects",
    priceRange: "₹4000 - ₹6000",
    features: [
      "Full Source Code",
      "Synopsis + Full Documentation",
      "Research Paper Support",
      "Professional PPT",
      "Project Deployment",
      "One-to-One Project Explanation",
      "Free Revisions & Changes",
      "Customized Delivery",
    ],
    recommended: false,
  },
];
