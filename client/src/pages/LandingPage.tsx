import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar.js';
import { ScoreGauge } from '../components/ScoreGauge.js';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Target,
  Sparkles,
  Zap,
  ShieldCheck,
  Search,
  Layers,
  TrendingUp,
  Copy,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="pt-20 pb-16 md:pt-28 md:pb-24 px-4 sm:px-6 lg:px-8 text-center max-w-5xl mx-auto">
          {/* Small Announcement Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-orange-200 bg-orange-50/80 text-orange-800 text-xs font-medium mb-8 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse"></span>
            <span>ResumeIQ AI • Ready for 2026 Season</span>
          </div>

          {/* Oversized Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-neutral-900 leading-[1.08] mb-6">
            Build a Stronger Resume.
            <br />
            <span className="text-neutral-900">Land Your Next Opportunity.</span>
          </h1>

          {/* Muted Subheading */}
          <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Analyze your resume against real job descriptions, uncover skill gaps,
            and improve your application with actionable AI-powered insights.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              to="/analyze"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-7 py-3.5 rounded-lg shadow-sm transition-all group"
            >
              <span>Analyze My Resume</span>
              <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#preview"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-800 font-medium px-6 py-3.5 rounded-lg transition-colors"
            >
              Explore Features
            </a>
          </div>

          {/* Three Feature Highlights below CTA */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-8 text-xs sm:text-sm text-neutral-600">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span>Resume insights that matter</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span>Job-specific skill matching</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span>Actionable AI suggestions</span>
            </div>
          </div>
        </section>

        {/* REALISTIC PRODUCT PREVIEW */}
        <section id="preview" className="px-4 sm:px-6 lg:px-8 pb-24 max-w-6xl mx-auto">
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xl shadow-neutral-200/40">
            {/* Window bar */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-neutral-200"></div>
                  <div className="w-3 h-3 rounded-full bg-neutral-200"></div>
                  <div className="w-3 h-3 rounded-full bg-neutral-200"></div>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  resumeiq-report-sde2.pdf
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700">
                  Target: Full-Stack Software Engineer
                </span>
              </div>
            </div>

            {/* Dashboard Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Score Column */}
              <div className="bg-neutral-50/80 border border-neutral-200/70 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                <p className="text-xs uppercase font-semibold tracking-wider text-neutral-400 mb-2">
                  Resume Match Score
                </p>
                <ScoreGauge score={84} size="lg" />
                <p className="text-xs text-neutral-500 mt-4 leading-relaxed max-w-xs">
                  Strong alignment in core stack and project impact. 3 target keywords can be strengthened.
                </p>
              </div>

              {/* Skills & Keywords Preview */}
              <div className="lg:col-span-2 space-y-5">
                {/* Matching Skills */}
                <div className="bg-neutral-50/50 border border-neutral-200/60 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Demonstrated Skills (7)
                    </span>
                    <span className="text-[11px] font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                      Matched
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Git'].map((s) => (
                      <span
                        key={s}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-neutral-200 text-neutral-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills Not Demonstrated */}
                <div className="bg-orange-50/30 border border-orange-200/60 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-orange-800">
                      Skills Not Demonstrated in Resume (3)
                    </span>
                    <span className="text-[11px] font-medium text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded-full border border-orange-200">
                      Opportunity
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Redis Caching', 'Docker Containerization', 'Unit Testing (Jest)'].map((s) => (
                      <span
                        key={s}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-orange-200 text-orange-900"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sample Bullet Improvement */}
                <div className="bg-white border border-neutral-200/80 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-700">
                      AI Bullet Point Refinement
                    </span>
                    <span className="text-[11px] text-neutral-400">Action + Metric</span>
                  </div>
                  <div className="text-xs text-neutral-500 line-through">
                    Worked on the backend APIs and helped improve the response times for users.
                  </div>
                  <div className="text-xs font-medium text-neutral-900 bg-neutral-50 p-2.5 rounded-lg border border-neutral-200/80 flex items-center justify-between gap-2">
                    <span>
                      Architected 12 RESTful endpoints using Node.js & Express, optimizing database query pipelines to reduce API latency by <strong>[35%]</strong>.
                    </span>
                    <span className="shrink-0 text-orange-600 text-[10px] font-semibold bg-orange-50 border border-orange-200 px-2 py-1 rounded">
                      Improved
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section id="features" className="py-20 border-t border-neutral-200/70 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest">
                Comprehensive Evaluation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-2 tracking-tight">
                Everything you need to beat the ATS and impress hiring managers.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-neutral-50/70 rounded-xl border border-neutral-200/70 hover:border-neutral-300 transition-colors space-y-3">
                <div className="w-10 h-10 rounded-lg bg-neutral-900 text-white flex items-center justify-center">
                  <Target className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="font-bold text-neutral-900 text-base">Job Description Match</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Compare your resume directly against real target job descriptions to identify exact alignment and gaps.
                </p>
              </div>

              <div className="p-6 bg-neutral-50/70 rounded-xl border border-neutral-200/70 hover:border-neutral-300 transition-colors space-y-3">
                <div className="w-10 h-10 rounded-lg bg-neutral-900 text-white flex items-center justify-center">
                  <Search className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="font-bold text-neutral-900 text-base">ATS Keyword Insights</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Discover keywords present in your resume vs essential keywords missing that recruiters look for.
                </p>
              </div>

              <div className="p-6 bg-neutral-50/70 rounded-xl border border-neutral-200/70 hover:border-neutral-300 transition-colors space-y-3">
                <div className="w-10 h-10 rounded-lg bg-neutral-900 text-white flex items-center justify-center">
                  <Layers className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="font-bold text-neutral-900 text-base">Section-by-Section Audit</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Granular feedback for Summary, Education, Experience, Skills, Projects, and Achievements.
                </p>
              </div>

              <div className="p-6 bg-neutral-50/70 rounded-xl border border-neutral-200/70 hover:border-neutral-300 transition-colors space-y-3">
                <div className="w-10 h-10 rounded-lg bg-neutral-900 text-white flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="font-bold text-neutral-900 text-base">Bullet Point Rewrites</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Transform vague, passive bullet points into high-impact accomplishment statements with copy-ready suggestions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-20 bg-[#FAFAFA] border-t border-neutral-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest">
                Simple 4-Step Flow
              </span>
              <h2 className="text-3xl font-extrabold text-neutral-900 mt-2 tracking-tight">
                How ResumeIQ Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Upload Resume', desc: 'Drag and drop your PDF resume. Text is safely extracted in memory.' },
                { step: '02', title: 'Paste Job Post', desc: 'Paste the requirements and responsibilities of your target role.' },
                { step: '03', title: 'AI Analysis', desc: 'Gemini evaluates relevance, skills alignment, and structural clarity.' },
                { step: '04', title: 'Actionable Report', desc: 'Get your estimated match score, missing keywords, and bullet rewrites.' },
              ].map((item) => (
                <div key={item.step} className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-xs space-y-2">
                  <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                    {item.step}
                  </span>
                  <h3 className="font-bold text-neutral-900 text-sm mt-3">{item.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                to="/analyze"
                className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-all group"
              >
                <span>Try It With Your Resume</span>
                <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white py-12 px-4 sm:px-6 lg:px-8 text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center text-white">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            </div>
            <span className="font-bold text-neutral-900 text-sm">ResumeIQ</span>
            <span className="text-neutral-400 ml-2">
              © {new Date().getFullYear()} ResumeIQ. Built for modern software engineering placements.
            </span>
          </div>

          <div className="flex items-center gap-6 text-neutral-600">
            <a
              href="https://github.com/mtsssrinivas/ResumeIQ"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-900 transition-colors"
            >
              GitHub Repository
            </a>
            <Link to="/analyze" className="hover:text-neutral-900 transition-colors">
              Analyzer
            </Link>
            <Link to="/login" className="hover:text-neutral-900 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
