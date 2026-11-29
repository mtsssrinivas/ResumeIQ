import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar.js';
import { Sidebar } from '../components/Sidebar.js';
import { resumeService } from '../services/resumeService.js';
import {
  UploadCloud,
  FileText,
  X,
  AlertCircle,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';

export const AnalyzerPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState<string>('Initiating evaluation...');
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileValidation = (selectedFile: File): boolean => {
    setError(null);
    if (selectedFile.type !== 'application/pdf' && !selectedFile.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF resumes (.pdf) are supported. Please select a PDF file.');
      return false;
    }
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size exceeds the 5MB limit. Please choose a smaller resume PDF.');
      return false;
    }
    return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (handleFileValidation(selected)) {
        setFile(selected);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selected = e.dataTransfer.files[0];
      if (handleFileValidation(selected)) {
        setFile(selected);
      }
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!file) {
      setError('Please upload your resume in PDF format.');
      return;
    }

    if (!jobDescription || jobDescription.trim().length < 20) {
      setError('Please provide a target job description (at least 20 characters).');
      return;
    }

    setIsSubmitting(true);
    setLoadingPhase('1/3: Extracting text from PDF resume...');

    const timer1 = setTimeout(() => {
      setLoadingPhase('2/3: Analyzing requirements & matching skills with Gemini AI...');
    }, 2500);

    const timer2 = setTimeout(() => {
      setLoadingPhase('3/3: Evaluating ATS keywords and synthesizing improvement suggestions...');
    }, 6000);

    try {
      const res = await resumeService.analyzeResume(file, jobDescription, jobTitle);
      clearTimeout(timer1);
      clearTimeout(timer2);
      if (res.success && res.data) {
        navigate(`/results/${res.data._id}`);
      } else {
        setError(res.message || 'Analysis could not be completed.');
      }
    } catch (err: any) {
      clearTimeout(timer1);
      clearTimeout(timer2);
      const apiMsg = err.response?.data?.message || err.message;
      setError(apiMsg || 'Analysis request failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <div className="hidden md:block">
          <Sidebar />
        </div>

        <main className="flex-1 p-6 sm:p-8 max-w-4xl space-y-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-50 text-orange-800 border border-orange-200 text-xs font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>AI Evaluation Engine</span>
            </div>
            <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">
              Analyze Your Resume
            </h1>
            <p className="text-sm text-neutral-600 mt-1">
              Upload your resume and paste the target job post. We will extract text,
              evaluate ATS keywords, identify gaps, and suggest bullet improvements.
            </p>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-800">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">Analysis Notice</p>
                <p className="text-xs leading-relaxed">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* STEP 1: UPLOAD RESUME */}
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="text-base font-bold text-neutral-900">
                    Upload Resume (PDF only)
                  </h2>
                </div>
                <span className="text-xs text-neutral-400">Max size: 5 MB</span>
              </div>

              {!file ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                    isDragging
                      ? 'border-neutral-900 bg-neutral-50 scale-[1.01]'
                      : 'border-neutral-300 hover:border-neutral-400 bg-neutral-50/50 hover:bg-neutral-50'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="w-12 h-12 rounded-xl bg-white border border-neutral-200 flex items-center justify-center mx-auto text-neutral-600 shadow-2xs mb-3">
                    <UploadCloud className="w-6 h-6 text-neutral-800" />
                  </div>
                  <p className="text-sm font-semibold text-neutral-900">
                    Click to browse or drag and drop your PDF
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Text-based PDF resumes recommended
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-neutral-50 border border-neutral-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-orange-600 shadow-2xs">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900 truncate max-w-sm">
                        {file.name}
                      </p>
                      <p className="text-xs text-neutral-400">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for parsing
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-white rounded-lg border border-transparent hover:border-neutral-200 transition-colors"
                    title="Remove file"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* STEP 2: JOB DESCRIPTION */}
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="text-base font-bold text-neutral-900">
                    Target Job Description
                  </h2>
                </div>
                {jobDescription.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setJobDescription('')}
                    className="text-xs text-neutral-400 hover:text-neutral-700 underline"
                  >
                    Clear text
                  </button>
                )}
              </div>

              {/* Optional Job Title */}
              <div>
                <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1.5">
                  Job Title / Target Role (Optional)
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Frontend Engineer, SDE 1, Full Stack Developer"
                  className="w-full px-3.5 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-neutral-900 transition-colors"
                />
              </div>

              {/* Job Description Textarea */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Job Requirements & Responsibilities
                  </label>
                  <span className="text-[11px] text-neutral-400 font-mono">
                    {jobDescription.length} characters
                  </span>
                </div>
                <textarea
                  rows={8}
                  required
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the target job description here (skills, responsibilities, minimum qualifications)..."
                  className="w-full p-3.5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-neutral-900 transition-colors leading-relaxed font-sans"
                />
              </div>
            </div>

            {/* ACTION / SUBMISSION */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <HelpCircle className="w-4 h-4 text-neutral-400" />
                <span>Both resume and job description are evaluated simultaneously.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !file || !jobDescription.trim()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-8 py-3.5 rounded-lg shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed group"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neutral-400 border-t-white rounded-full animate-spin"></div>
                    <span>{loadingPhase}</span>
                  </>
                ) : (
                  <>
                    <span>Run AI Analysis</span>
                    <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};
