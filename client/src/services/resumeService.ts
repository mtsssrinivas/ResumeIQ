import { API } from './api.js';
import { ResumeAnalysis, AnalysisSummary } from '../types/index.js';

export const resumeService = {
  async analyzeResume(
    file: File,
    jobDescription: string,
    jobTitle?: string
  ): Promise<{ success: boolean; data: ResumeAnalysis; message?: string }> {
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jobDescription);
    if (jobTitle) {
      formData.append('jobTitle', jobTitle);
    }

    const { data } = await API.post<{
      success: boolean;
      data: ResumeAnalysis;
      message?: string;
    }>('/resume/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return data;
  },

  async getHistory(): Promise<{ success: boolean; data: AnalysisSummary[] }> {
    const { data } = await API.get<{ success: boolean; data: AnalysisSummary[] }>(
      '/resume/history'
    );
    return data;
  },

  async getAnalysisById(
    id: string
  ): Promise<{ success: boolean; data: ResumeAnalysis }> {
    const { data } = await API.get<{ success: boolean; data: ResumeAnalysis }>(
      `/resume/${id}`
    );
    return data;
  },

  async deleteAnalysis(
    id: string
  ): Promise<{ success: boolean; message: string }> {
    const { data } = await API.delete<{ success: boolean; message: string }>(
      `/resume/${id}`
    );
    return data;
  },
};
