import { Request } from 'express';
import { Types } from 'mongoose';

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface ISectionFeedback {
  rating: 'Strong' | 'Needs Improvement' | 'Missing';
  strengths: string[];
  suggestions: string[];
}

export interface ISectionAnalysis {
  summary: ISectionFeedback;
  education: ISectionFeedback;
  skills: ISectionFeedback;
  experience: ISectionFeedback;
  projects: ISectionFeedback;
  achievements: ISectionFeedback;
}

export interface IBulletPointImprovement {
  original: string;
  improved: string;
  explanation: string;
}

export interface IResumeAnalysis {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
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
  sectionAnalysis: ISectionAnalysis;
  suggestions: string[];
  bulletPointImprovements: IBulletPointImprovement[];
  createdAt: Date;
}

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    name: string;
  };
}
