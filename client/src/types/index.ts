export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface SectionFeedback {
  rating: 'Strong' | 'Needs Improvement' | 'Missing';
  strengths: string[];
  suggestions: string[];
}

export interface SectionAnalysis {
  summary: SectionFeedback;
  education: SectionFeedback;
  skills: SectionFeedback;
  experience: SectionFeedback;
  projects: SectionFeedback;
  achievements: SectionFeedback;
}

export interface BulletPointImprovement {
  original: string;
  improved: string;
  explanation: string;
}

export interface ResumeAnalysis {
  _id: string;
  userId: string;
  resumeFileName: string;
  jobTitle?: string;
  jobDescription: string;
  extractedResumeText: string;
  matchScore: number;
  scoreExplanation: string;
  matchingSkills: string[];
  missingSkills: string[];
  relevantJobSkills: string[];
  keywordsFound: string[];
  missingKeywords: string[];
  sectionAnalysis: SectionAnalysis;
  suggestions: string[];
  bulletPointImprovements: BulletPointImprovement[];
  createdAt: string;
}

export interface AnalysisSummary {
  _id: string;
  resumeFileName: string;
  jobTitle?: string;
  matchScore: number;
  scoreExplanation: string;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: User;
}
