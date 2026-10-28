export type ProjectCategory = 'all' | 'erp' | 'saas' | 'automation';

export interface Project {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  architecture: string;
  description: string;
  highlights: string[];
  technicalMetrics: { label: string; value: string }[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  location: string;
  category: string;
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  description: string;
  badge: string;
}

export interface SkillGroup {
  index: string;
  domain: string;
  icon: string;
  summary: string;
  skills: { name: string; level: string }[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: string;
}
