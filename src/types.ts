export interface Skill {
  id: string;
  category: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface Project {
  id: string;
  title: string;
  focus: string;
  description: string;
  techStack: string[];
  metrics: string[];
  logoUrl?: string;
  websiteUrl?: string;
  isPersonalProject?: boolean;
  role?: string;
  roleDescription?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}
