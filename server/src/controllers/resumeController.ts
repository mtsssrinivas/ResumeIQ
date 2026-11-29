import { Response } from 'express';
import { AuthRequest } from '../types/index.js';
import {
  createAnalysis,
  getAnalysesByUserId,
  getAnalysisById as fetchAnalysisById,
  deleteAnalysisById,
} from '../services/storeService.js';
import { extractTextFromPdf } from '../services/pdfService.js';
import { analyzeResumeWithAI } from '../services/geminiService.js';

export const analyzeResume = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'Please upload a PDF resume file.',
      });
      return;
    }

    const { jobDescription, jobTitle } = req.body;
    if (!jobDescription || jobDescription.trim().length < 20) {
      res.status(400).json({
        success: false,
        message: 'Please provide a meaningful job description (at least 20 characters).',
      });
      return;
    }

    // Extract text from the uploaded PDF buffer
    const { text: extractedResumeText } = await extractTextFromPdf(req.file.buffer);

    // Call Gemini AI for ATS & resume analysis
    const aiResult = await analyzeResumeWithAI(
      extractedResumeText,
      jobDescription.trim()
    );

    // Persist analysis record
    const analysisRecord = await createAnalysis({
      userId: req.user.userId as any,
      resumeFileName: req.file.originalname,
      jobTitle: jobTitle?.trim() || aiResult.jobTitle || 'Target Role',
      jobDescription: jobDescription.trim(),
      extractedResumeText,
      matchScore: aiResult.matchScore,
      scoreExplanation: aiResult.scoreExplanation,
      matchingSkills: aiResult.matchingSkills,
      missingSkills: aiResult.missingSkills,
      relevantJobSkills: aiResult.relevantJobSkills,
      keywordsFound: aiResult.keywordsFound,
      missingKeywords: aiResult.missingKeywords,
      sectionAnalysis: aiResult.sectionAnalysis,
      suggestions: aiResult.suggestions,
      bulletPointImprovements: aiResult.bulletPointImprovements,
    });

    res.status(201).json({
      success: true,
      message: 'Resume analyzed successfully.',
      data: analysisRecord,
    });
  } catch (err: any) {
    console.error('[Resume Analyze Controller Error]:', err.message || err);
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to analyze resume.',
    });
  }
};

export const getAnalysisHistory = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const history = await getAnalysesByUserId(req.user.userId);

    res.status(200).json({
      success: true,
      data: history,
    });
  } catch (err: any) {
    console.error('[History Fetch Error]:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve analysis history.',
    });
  }
};

export const getAnalysisById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { id } = req.params;
    const analysis = await fetchAnalysisById(id);

    if (!analysis) {
      res.status(404).json({
        success: false,
        message: 'Resume analysis record not found.',
      });
      return;
    }

    // Ownership check
    if (analysis.userId.toString() !== req.user.userId) {
      res.status(403).json({
        success: false,
        message: 'Access forbidden. You do not own this analysis report.',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: analysis,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve analysis report.',
    });
  }
};

export const deleteAnalysis = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { id } = req.params;
    const analysis = await fetchAnalysisById(id);

    if (!analysis) {
      res.status(404).json({
        success: false,
        message: 'Analysis record not found.',
      });
      return;
    }

    // Ownership check
    if (analysis.userId.toString() !== req.user.userId) {
      res.status(403).json({
        success: false,
        message: 'Access forbidden. You cannot delete an analysis you do not own.',
      });
      return;
    }

    await deleteAnalysisById(id);

    res.status(200).json({
      success: true,
      message: 'Analysis report deleted successfully.',
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete analysis record.',
    });
  }
};
