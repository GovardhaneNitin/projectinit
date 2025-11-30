/**
 * Type Definitions
 *
 * Centralized TypeScript interfaces for the application.
 * Provides type safety and documentation for data structures.
 */

import { LucideIcon } from "lucide-react";

/**
 * Feature Interface
 * Represents a single feature/benefit offered to customers
 */
export interface Feature {
  /** Unique identifier for the feature */
  id: string;
  /** Display title of the feature */
  title: string;
  /** Detailed description of the feature */
  description: string;
  /** Lucide icon component for visual representation */
  icon: LucideIcon;
}

/**
 * ProjectType Interface
 * Represents a category of projects offered
 */
export interface ProjectType {
  /** Unique identifier for the project type */
  id: string;
  /** Display title of the project category */
  title: string;
  /** Comma-separated examples of technologies/frameworks */
  examples: string;
  /** Lucide icon component for visual representation */
  icon: LucideIcon;
}

/**
 * PricingTier Interface
 * Represents a pricing plan with features and cost information
 */
export interface PricingTier {
  /** Unique identifier for the pricing tier */
  id: string;
  /** Display name of the tier (e.g., "Basic", "Premium") */
  name: string;
  /** Price range or starting price display text */
  priceRange: string;
  /** List of features included in this tier */
  features: string[];
  /** Whether this tier should be highlighted as recommended */
  recommended?: boolean;
}
