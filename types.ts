import { LucideIcon } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  description: string;
  raised: number;
  goal: number;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Stat {
  id: number;
  value: number; // Changed to number for animation
  suffix: string; // Added suffix like '+' or '位'
  label: string;
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  summary: string;
  image: string;
  readTime: string; // Added based on requirements
  category: string;
}