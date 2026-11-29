import mongoose, { Schema } from 'mongoose';
import { IResumeAnalysis } from '../types/index.js';

const SectionFeedbackSchema = new Schema(
  {
    rating: {
      type: String,
      enum: ['Strong', 'Needs Improvement', 'Missing'],
      required: true,
    },
    strengths: [{ type: String }],
    suggestions: [{ type: String }],
  },
  { _id: false }
);

const BulletPointImprovementSchema = new Schema(
  {
    original: { type: String, required: true },
    improved: { type: String, required: true },
    explanation: { type: String, required: true },
  },
  { _id: false }
);

const ResumeAnalysisSchema = new Schema<IResumeAnalysis>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    resumeFileName: {
      type: String,
      required: true,
    },
    jobTitle: {
      type: String,
      default: 'Target Role',
    },
    jobDescription: {
      type: String,
      required: true,
    },
    extractedResumeText: {
      type: String,
      required: true,
    },
    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    scoreExplanation: {
      type: String,
      required: true,
    },
    matchingSkills: [{ type: String }],
    missingSkills: [{ type: String }],
    relevantJobSkills: [{ type: String }],
    keywordsFound: [{ type: String }],
    missingKeywords: [{ type: String }],
    sectionAnalysis: {
      summary: { type: SectionFeedbackSchema, required: true },
      education: { type: SectionFeedbackSchema, required: true },
      skills: { type: SectionFeedbackSchema, required: true },
      experience: { type: SectionFeedbackSchema, required: true },
      projects: { type: SectionFeedbackSchema, required: true },
      achievements: { type: SectionFeedbackSchema, required: true },
    },
    suggestions: [{ type: String }],
    bulletPointImprovements: [BulletPointImprovementSchema],
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const ResumeAnalysis = mongoose.model<IResumeAnalysis>(
  'ResumeAnalysis',
  ResumeAnalysisSchema
);
