export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  social: {
    github: string;
    linkedin: string;
    twitter?: string;
  };
  resumeUrl: string;
  available: boolean;
}

export interface ProjectMetrics {
  performance?: string;
  users?: string;
  stability?: string;
  improvement?: string;
}

export interface Project {
  id: string;
  title: string;
  date: string;
  role: string;
  teamSize?: string;
  thumbnail: string;
  demo?: string;
  description: string;
  features: string[];
  tech: string[];
  metrics?: ProjectMetrics;
  github: string;
  liveDemo?: string;
  category: string;
}

export interface Skill {
  name: string;
  category: string;
  level: number;
  icon?: string;
  relatedProjects?: string[];
}

export interface Education {
  school: string;
  degree: string;
  duration: string;
  gpa: string;
  highlights: string[];
  location?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}
