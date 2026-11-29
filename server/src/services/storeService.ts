import mongoose, { Types } from 'mongoose';
import { User } from '../models/User.js';
import { ResumeAnalysis } from '../models/ResumeAnalysis.js';
import { IUser, IResumeAnalysis } from '../types/index.js';

// In-memory fallback stores
const memoryUsers: IUser[] = [];
const memoryAnalyses: IResumeAnalysis[] = [];

export const isDbConnected = (): boolean => {
  return mongoose.connection.readyState === 1;
};

// USER REPOSITORY
export const findUserByEmail = async (email: string): Promise<IUser | null> => {
  if (isDbConnected()) {
    return await User.findOne({ email: email.toLowerCase().trim() });
  }
  const found = memoryUsers.find(
    (u) => u.email.toLowerCase() === email.toLowerCase().trim()
  );
  return found || null;
};

export const findUserById = async (id: string): Promise<IUser | null> => {
  if (isDbConnected()) {
    return await User.findById(id).select('-passwordHash');
  }
  const found = memoryUsers.find((u) => u._id.toString() === id);
  if (!found) return null;
  const { passwordHash, ...userWithoutHash } = found;
  return userWithoutHash as IUser;
};

export const createUser = async (data: {
  name: string;
  email: string;
  passwordHash: string;
}): Promise<IUser> => {
  if (isDbConnected()) {
    return await User.create(data);
  }
  const newUser: IUser = {
    _id: new Types.ObjectId(),
    name: data.name,
    email: data.email.toLowerCase().trim(),
    passwordHash: data.passwordHash,
    createdAt: new Date(),
  };
  memoryUsers.push(newUser);
  return newUser;
};

// RESUME ANALYSIS REPOSITORY
export const createAnalysis = async (
  data: Partial<IResumeAnalysis>
): Promise<IResumeAnalysis> => {
  if (isDbConnected()) {
    return await ResumeAnalysis.create(data);
  }
  const newRecord: IResumeAnalysis = {
    _id: new Types.ObjectId(),
    userId: new Types.ObjectId(data.userId?.toString()),
    resumeFileName: data.resumeFileName || 'resume.pdf',
    jobTitle: data.jobTitle || 'Target Role',
    jobDescription: data.jobDescription || '',
    extractedResumeText: data.extractedResumeText || '',
    matchScore: data.matchScore ?? 75,
    scoreExplanation: data.scoreExplanation || '',
    matchingSkills: data.matchingSkills || [],
    missingSkills: data.missingSkills || [],
    relevantJobSkills: data.relevantJobSkills || [],
    keywordsFound: data.keywordsFound || [],
    missingKeywords: data.missingKeywords || [],
    sectionAnalysis: data.sectionAnalysis as any,
    suggestions: data.suggestions || [],
    bulletPointImprovements: data.bulletPointImprovements || [],
    createdAt: new Date(),
  };
  memoryAnalyses.push(newRecord);
  return newRecord;
};

export const getAnalysesByUserId = async (
  userId: string
): Promise<Partial<IResumeAnalysis>[]> => {
  if (isDbConnected()) {
    return await ResumeAnalysis.find({ userId })
      .select('resumeFileName jobTitle matchScore scoreExplanation createdAt')
      .sort({ createdAt: -1 })
      .lean();
  }
  return memoryAnalyses
    .filter((a) => a.userId.toString() === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((a) => ({
      _id: a._id,
      resumeFileName: a.resumeFileName,
      jobTitle: a.jobTitle,
      matchScore: a.matchScore,
      scoreExplanation: a.scoreExplanation,
      createdAt: a.createdAt,
    }));
};

export const getAnalysisById = async (
  id: string
): Promise<IResumeAnalysis | null> => {
  if (isDbConnected()) {
    return await ResumeAnalysis.findById(id);
  }
  const found = memoryAnalyses.find((a) => a._id.toString() === id);
  return found || null;
};

export const deleteAnalysisById = async (
  id: string
): Promise<boolean> => {
  if (isDbConnected()) {
    const res = await ResumeAnalysis.findByIdAndDelete(id);
    return Boolean(res);
  }
  const idx = memoryAnalyses.findIndex((a) => a._id.toString() === id);
  if (idx !== -1) {
    memoryAnalyses.splice(idx, 1);
    return true;
  }
  return false;
};
