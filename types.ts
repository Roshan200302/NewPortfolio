export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  details: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  tools: string;
  category: 'VR' | 'AR' | 'MR' | 'AI';
  imageUrl: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  description: string;
}