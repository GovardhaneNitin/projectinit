import { LucideIcon } from 'lucide-react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectType {
  id: string;
  title: string;
  examples: string;
  icon: LucideIcon;
}

export interface PricingTier {
  id: string;
  name: string;
  priceRange: string;
  features: string[];
  recommended?: boolean;
}