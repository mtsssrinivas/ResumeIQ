import { GoogleGenerativeAI } from '@google/generative-ai';
import { ISectionAnalysis, IBulletPointImprovement } from '../types/index.js';

export interface AIAnalysisOutput {
  jobTitle: string;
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
}

export const analyzeResumeWithAI = async (
  resumeText: string,
  jobDescription: string
): Promise<AIAnalysisOutput> => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '') {
    throw new Error(
      'Gemini API key is not configured. Please set a valid GEMINI_API_KEY in server/.env (or root .env). You can get a free API key at https://aistudio.google.com/'
    );
  }

  const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      temperature: 0.2,
      responseMimeType: 'application/json',
    },
  });

  const prompt = `
You are an expert technical recruiter, career coach, and ATS specialist.
Perform a thorough, objective, and realistic analysis of the candidate's resume against the provided target job description.

CRITICAL INSTRUCTIONS & ETHICAL GUIDELINES:
1. Do not invent fake metrics, accomplishments, employment history, companies, or skills.
2. Label the overall score as "Resume Match Score" (0 to 100). Explain that it is an estimated alignment assessment based on evidence, relevance, and presentation.
3. For missing skills, frame them as "Skills not demonstrated in the resume" rather than claiming the candidate lacks the ability.
4. If a section (e.g. Summary, Achievements) does not exist in the resume, mark its rating as "Missing" with constructive advice on whether/how to add it, rather than inventing content.
5. In bullet point improvements, pick up to 5 weak bullet points directly from the resume. For each, give the original bullet, a rewritten improved bullet following the Action Verb + Context + Outcome structure, and an explanation. If quantifiable metrics are missing, use clear placeholders like "[X%]" or "[number]" and explain how the user can supply their genuine numbers.
6. Return between 5 and 8 actionable, specific suggestions.

Resume Content:
"""
${resumeText.slice(0, 15000)}
"""

Target Job Description:
"""
${jobDescription.slice(0, 8000)}
"""

You MUST respond strictly with a valid JSON object matching this exact schema:
{
  "jobTitle": "Target job title identified from job description",
  "matchScore": 75,
  "scoreExplanation": "Concise explanation of how this score was calculated based on skills alignment, project relevance, and resume structure.",
  "matchingSkills": ["Skill 1", "Skill 2"],
  "missingSkills": ["Skill not demonstrated in resume 1", "Skill 2"],
  "relevantJobSkills": ["Key skill 1 required by JD", "Key skill 2"],
  "keywordsFound": ["Keyword 1", "Keyword 2"],
  "missingKeywords": ["Relevant keyword 1", "Relevant keyword 2"],
  "sectionAnalysis": {
    "summary": {
      "rating": "Strong" | "Needs Improvement" | "Missing",
      "strengths": ["string"],
      "suggestions": ["string"]
    },
    "education": {
      "rating": "Strong" | "Needs Improvement" | "Missing",
      "strengths": ["string"],
      "suggestions": ["string"]
    },
    "skills": {
      "rating": "Strong" | "Needs Improvement" | "Missing",
      "strengths": ["string"],
      "suggestions": ["string"]
    },
    "experience": {
      "rating": "Strong" | "Needs Improvement" | "Missing",
      "strengths": ["string"],
      "suggestions": ["string"]
    },
    "projects": {
      "rating": "Strong" | "Needs Improvement" | "Missing",
      "strengths": ["string"],
      "suggestions": ["string"]
    },
    "achievements": {
      "rating": "Strong" | "Needs Improvement" | "Missing",
      "strengths": ["string"],
      "suggestions": ["string"]
    }
  },
  "suggestions": [
    "Specific actionable suggestion 1",
    "Specific actionable suggestion 2",
    "Specific actionable suggestion 3",
    "Specific actionable suggestion 4",
    "Specific actionable suggestion 5"
  ],
  "bulletPointImprovements": [
    {
      "original": "Original weak bullet from resume",
      "improved": "Strengthened bullet with action verb, technical details, and outcome placeholder",
      "explanation": "Why this improvement works and how to supply genuine metrics."
    }
  ]
}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();

    // Clean JSON response (strip markdown fences if present)
    const cleanedJsonStr = responseText
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();

    const parsed: AIAnalysisOutput = JSON.parse(cleanedJsonStr);

    // Validate essential fields
    if (typeof parsed.matchScore !== 'number') {
      parsed.matchScore = Math.max(0, Math.min(100, parseInt(String(parsed.matchScore), 10) || 60));
    } else {
      parsed.matchScore = Math.max(0, Math.min(100, Math.round(parsed.matchScore)));
    }

    if (!parsed.jobTitle) {
      parsed.jobTitle = 'Target Role';
    }

    if (!Array.isArray(parsed.matchingSkills)) parsed.matchingSkills = [];
    if (!Array.isArray(parsed.missingSkills)) parsed.missingSkills = [];
    if (!Array.isArray(parsed.relevantJobSkills)) parsed.relevantJobSkills = [];
    if (!Array.isArray(parsed.keywordsFound)) parsed.keywordsFound = [];
    if (!Array.isArray(parsed.missingKeywords)) parsed.missingKeywords = [];
    if (!Array.isArray(parsed.suggestions)) parsed.suggestions = [];
    if (!Array.isArray(parsed.bulletPointImprovements)) parsed.bulletPointImprovements = [];

    // Ensure sectionAnalysis structure
    const defaultSection = { rating: 'Needs Improvement' as const, strengths: [], suggestions: [] };
    parsed.sectionAnalysis = {
      summary: parsed.sectionAnalysis?.summary || { ...defaultSection, rating: 'Missing' },
      education: parsed.sectionAnalysis?.education || defaultSection,
      skills: parsed.sectionAnalysis?.skills || defaultSection,
      experience: parsed.sectionAnalysis?.experience || defaultSection,
      projects: parsed.sectionAnalysis?.projects || defaultSection,
      achievements: parsed.sectionAnalysis?.achievements || { ...defaultSection, rating: 'Missing' },
    };

    return parsed;
  } catch (err: any) {
    console.error('[Gemini Service Error]:', err.message || err);
    if (err.message && err.message.includes('API_KEY_INVALID')) {
      throw new Error(
        'The provided GEMINI_API_KEY is invalid. Please check your key at https://aistudio.google.com/ and update server/.env'
      );
    }
    if (err.message && err.message.includes('quota')) {
      throw new Error('Gemini API quota exceeded. Please check your Gemini rate limits or billing.');
    }
    throw new Error(`AI Analysis failed: ${err.message || 'Unable to parse AI response'}`);
  }
};
