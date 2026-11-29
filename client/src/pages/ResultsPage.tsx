import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar.js';
import { Sidebar } from '../components/Sidebar.js';
import { ScoreGauge } from '../components/ScoreGauge.js';
import { SectionCard } from '../components/SectionCard.js';
import { BulletComparison } from '../components/BulletComparison.js';
import { resumeService } from '../services/resumeService.js';
import { ResumeAnalysis } from '../types/index.js';
import {
  Printer,
  ArrowLeft,
  FileText,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Tag,
  Lightbulb,
  PlusCircle,
  ShieldAlert,
} from 'lucide-react';

export const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      if (!id) return;
      try {
        const res = await resumeService.getAnalysisById(id);
        setAnalysis(res.data);
      } catch (err: any) {
        setError(
          err.response?.data?.message || 'Failed to retrieve this analysis record.'
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysis();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-neutral-300 border-t-neutral-900 rounded-full animate-spin"></div>
            <p className="text-xs text-neutral-500 font-medium">Loading analysis report...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
        <Navbar />
        <div className="flex-1 max-w-xl mx-auto p-6 sm:p-12 text-center space-y-4">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-neutral-900">Report Not Available</h2>
          <p className="text-sm text-neutral-500">{error || 'Record could not be found.'}</p>
          <div className="pt-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-neutral-900 text-white text-sm font-medium px-4 py-2 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      <div className="no-print">
        <Navbar />
      </div>

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <div className="hidden md:block no-print">
          <Sidebar />
        </div>

        <main className="flex-1 p-6 sm:p-8 space-y-8 max-w-5xl">
          {/* HEADER & ACTION BAR */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Link
                  to="/history"
                  className="text-xs text-neutral-500 hover:text-neutral-900 flex items-center gap-1 no-print transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>History</span>
                </Link>
                <span className="text-xs text-neutral-300 no-print">•</span>
                <span className="text-xs uppercase font-semibold tracking-wider text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                  Analysis Report
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                {analysis.jobTitle || 'Target Role Analysis'}
              </h1>
              <p className="text-xs text-neutral-500 flex items-center gap-3 font-mono">
                <span>{analysis.resumeFileName}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-neutral-400" />
                  {new Date(analysis.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3 no-print">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-neutral-800 transition-colors shadow-2xs"
                title="Print or Save as PDF"
              >
                <Printer className="w-4 h-4 text-neutral-600" />
                <span>Print / Save PDF</span>
              </button>
              <Link
                to="/analyze"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold shadow-sm transition-colors"
              >
                <PlusCircle className="w-4 h-4 text-orange-400" />
                <span>Analyze Another</span>
              </Link>
            </div>
          </div>

          {/* 1. RESUME MATCH SCORE CARD */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="flex flex-col items-center justify-center p-6 bg-neutral-50/80 rounded-xl border border-neutral-200/60 text-center">
                <span className="text-xs uppercase font-semibold tracking-wider text-neutral-400 mb-2">
                  Resume Match Score
                </span>
                <ScoreGauge score={analysis.matchScore} size="lg" />
                <span className="text-[11px] text-neutral-400 mt-2">
                  Estimated Alignment Assessment
                </span>
              </div>

              <div className="md:col-span-2 space-y-3">
                <div className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-800 border border-neutral-200">
                  <Sparkles className="w-3 h-3 text-orange-500" />
                  <span>Executive Assessment Summary</span>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {analysis.scoreExplanation}
                </p>
                <div className="p-3 bg-amber-50/60 border border-amber-200/70 rounded-lg text-xs text-amber-800 leading-relaxed">
                  <strong>Notice on Scoring:</strong> This metric is an estimated match
                  rating calculated by evaluating explicit skills, project experience,
                  and keyword overlap. It does not replace human recruiter screening.
                </div>
              </div>
            </div>
          </section>

          {/* 2. SKILLS MATCH BREAKDOWN */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
                Skills Match Breakdown
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Comparison of skills detected in your resume against expectations in the job description.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Matching Skills */}
              <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200/70 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Matching Skills ({analysis.matchingSkills.length})</span>
                  </span>
                  <span className="text-[11px] font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200">
                    Demonstrated
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchingSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-neutral-200 text-neutral-800 shadow-2xs"
                    >
                      {skill}
                    </span>
                  ))}
                  {analysis.matchingSkills.length === 0 && (
                    <p className="text-xs text-neutral-400 italic">No direct matching skills detected.</p>
                  )}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="p-5 rounded-xl bg-orange-50/30 border border-orange-200/70 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange-900 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    <span>Skills Not Demonstrated ({analysis.missingSkills.length})</span>
                  </span>
                  <span className="text-[11px] font-medium text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded border border-orange-200">
                    Skill Gap
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 leading-snug">
                  Skills mentioned in the job description that were not clearly evidenced in your resume text.
                </p>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-orange-200 text-orange-900 shadow-2xs"
                    >
                      {skill}
                    </span>
                  ))}
                  {analysis.missingSkills.length === 0 && (
                    <p className="text-xs text-neutral-500 italic">No significant missing skills identified.</p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 3. KEYWORD ANALYSIS */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
                ATS Keyword Analysis
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Keywords frequently parsed by automated applicant tracking filters for this job description.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Keywords Found */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                  <span className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Keywords Found in Resume</span>
                  </span>
                  <span className="text-xs text-neutral-500">{analysis.keywordsFound.length} items</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.keywordsFound.map((kw, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-neutral-100 text-neutral-800 font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Keywords */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                  <span className="text-xs font-semibold text-orange-900 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-orange-600" />
                    <span>Relevant Keywords to Consider</span>
                  </span>
                  <span className="text-xs text-neutral-500">{analysis.missingKeywords.length} items</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.missingKeywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-900 font-medium"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-neutral-400">
                  * Only incorporate keywords that accurately reflect your actual hands-on projects or experience.
                </p>
              </div>
            </div>
          </section>

          {/* 4. SECTION-BY-SECTION ANALYSIS */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
                Section-by-Section Quality Audit
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Evaluation of key resume sections for structural clarity, technical depth, and completeness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <SectionCard title="Professional Summary" feedback={analysis.sectionAnalysis.summary} />
              <SectionCard title="Skills Section" feedback={analysis.sectionAnalysis.skills} />
              <SectionCard title="Work Experience" feedback={analysis.sectionAnalysis.experience} />
              <SectionCard title="Technical Projects" feedback={analysis.sectionAnalysis.projects} />
              <SectionCard title="Education" feedback={analysis.sectionAnalysis.education} />
              <SectionCard title="Achievements" feedback={analysis.sectionAnalysis.achievements} />
            </div>
          </section>

          {/* 5. RESUME IMPROVEMENT SUGGESTIONS */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-200">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
                  Actionable Improvement Suggestions
                </h2>
                <p className="text-xs text-neutral-500">
                  Tailored steps to improve your resume's competitive standing for this role.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2">
              {analysis.suggestions.map((suggestion, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/70 flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-neutral-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                    {suggestion}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. BULLET POINT IMPROVEMENTS */}
          {analysis.bulletPointImprovements && analysis.bulletPointImprovements.length > 0 && (
            <section className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
                  Bullet Point Rewrites ({analysis.bulletPointImprovements.length})
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Weak statements rewritten with strong action verbs, technical context, and quantifiable metric placeholders.
                </p>
              </div>

              <div className="space-y-4">
                {analysis.bulletPointImprovements.map((bullet, idx) => (
                  <BulletComparison key={idx} bullet={bullet} index={idx} />
                ))}
              </div>
            </section>
          )}

          {/* BOTTOM ACTIONS */}
          <div className="pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
            <Link
              to="/history"
              className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              ← Back to Analysis History
            </Link>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="px-4 py-2 text-xs font-medium border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors text-neutral-800"
              >
                Print Report
              </button>
              <Link
                to="/analyze"
                className="px-4 py-2 text-xs font-medium bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg shadow-sm transition-colors"
              >
                Analyze Another Resume
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
