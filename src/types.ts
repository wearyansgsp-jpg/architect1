export interface SitemapSubLink {
  label: string;
  link: string;
}

export interface SitemapItem {
  label: string;
  link: string;
  subLinks?: SitemapSubLink[];
}

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  heroVideoUrl: string;
  address: string;
  phone: string;
  email: string;
  coordinates: string; // e.g. "40.7128° N, 74.0060° W"
  manifesto: string;
  sitemap: SitemapItem[];
}

export interface Project {
  id: string;
  title: string;
  category: string; // Residential, Commercial, Interior, Cultural, Landscape
  year: string;
  location: string;
  area: string; // e.g., "4,200 sqft"
  description: string;
  imageUrl: string;
  blueprintUrl?: string; // Optional CAD or blueprint drawing link
  isFeatured: boolean;
  status: "In Progress" | "Completed" | "Conceptual" | string;
  updatedAt?: string;
}

export interface StudioStat {
  label: string;
  value: string;
}
