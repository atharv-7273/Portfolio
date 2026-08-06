export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  category: 'Full Stack' | 'AI & ML' | 'IoT & Embedded' | 'Hackathon';
  featured: boolean;
  image: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  githubUrl: string;
  liveUrl: string;
  architectureHighlights: string[];
  demoType: 'ecommerce' | 'collab' | 'iot' | 'crop' | 'rockfall';
}

export interface Skill {
  name: string;
  category: 'Programming' | 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'AI & ML';
  level: number; // 1-100
  experience: string;
  iconName: string;
  description: string;
  popularUses: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  type: 'Internship' | 'Hackathon' | 'Training' | 'Achievement';
  description: string[];
  technologies: string[];
  badgeText?: string;
  certificateUrl?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuingOrganization: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  skillsCovered: string[];
  badgeColor: string;
  logoIcon: string;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  date: string;
  rank: string;
  description: string;
  impact: string;
  tags: string[];
  link?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  coursework: string[];
  honors: string[];
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  category: string;
}
