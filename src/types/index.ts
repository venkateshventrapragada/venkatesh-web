// Common types used across components

export interface NavItem {
  name: string;
  href: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
}

export interface ContactInfo {
  icon: React.ReactNode;
  title: string;
  value: string;
  href: string;
}

export interface SocialLink {
  icon: React.ReactNode;
  name: string;
  href: string;
}

export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
