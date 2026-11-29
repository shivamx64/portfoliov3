export type NavItem = {
  label: string;
  href: string;
  index: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  external?: boolean;
};

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  status: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  visual: 'streamix' | 'secure' | 'open-source';
  index: string;
  featured: boolean;
};

export type Service = {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
};

export type Experiment = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  tags: string[];
  preview: 'field' | 'kinetic' | 'orbit' | 'modules';
  live: boolean;
};

export type ExperienceEntry = {
  period: string;
  role: string;
  organisation: string;
  location: string;
  description: string;
  highlights: string[];
  stack: string[];
  href?: string;
};
