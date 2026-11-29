import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar.js';
import { Sidebar } from '../components/Sidebar.js';
import { ScoreGauge } from '../components/ScoreGauge.js';
import { useAuth } from '../context/AuthContext.js';
import { resumeService } from '../services/resumeService.js';
import { AnalysisSummary } from '../types/index.js';
import {
  FileText,
  ArrowRight,
  Clock,
  Sparkles,
  Search,
  ExternalLink,
  PlusCircle,
  TrendingUp,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<AnalysisSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await resumeService.getHistory();
        setHistory(res.data);
      } catch (err: any) {
        setError('Failed to load recent analyses.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const latestAnalysis = history.length > 0 ? history[0] : null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <div className="hidden md:block">
          <Sidebar />
        </div>

        <main className="flex-1 p-6 sm:p-8 space-y-8 max-w-5xl">
          {/* Welcome Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Welcome back, {user?.name || 'Engineer'}
              </h1>
              <p className="text-sm text-neutral-500 mt-1">
                Here is your resume evaluation overview and target alignment.
              </p>
            </div>
            <Link
              to="/analyze"
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition-all group shrink-0"
            >
              <PlusCircle className="w-4 h-4 text-orange-400" />
              <span>Analyze New Resume</span>
            </Link>
          </div>

          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-3">
              <div className="w-8 h-8 border-2 border-neutral-300 border-t-neutral-900 rounded-full animate-spin"></div>
              <p className="text-xs text-neutral-500">Loading your dashboard...</p>
            </div>
          ) : history.length === 0 ? (
            /* Beautiful Empty State */
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-10 text-center max-w-xl mx-auto shadow-sm space-y-5 my-8">
              <div className="w-14 h-14 bg-orange-50 border border-orange-200/80 rounded-2xl flex items-center justify-center mx-auto text-orange-600">
                <FileText className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-900">
                  No resume analyses yet
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed max-w-md mx-auto">
                  Upload your PDF resume alongside any job description to discover
                  missing keywords, skills match, and tailored bullet point rewrites.
                </p>
              </div>
              <Link
                to="/analyze"
                className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-sm transition-all group"
              >
                <span>Start Your First Analysis</span>
                <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ) : (
            <>
              {/* Latest Analysis Summary Card */}
              {latestAnalysis && (
                <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-100">
                    <div className="flex items-center gap-2">
                      <span className="text-xs uppercase font-semibold tracking-wider text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                        Latest Analysis
                      </span>
                      <span className="text-xs text-neutral-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(latestAnalysis.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <Link
                      to={`/results/${latestAnalysis._id}`}
                      className="text-xs font-semibold text-neutral-900 hover:text-orange-600 flex items-center gap-1 transition-colors"
                    >
                      <span>View Full Report</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div className="flex flex-col items-center text-center p-4 bg-neutral-50 rounded-xl border border-neutral-200/60">
                      <ScoreGauge score={latestAnalysis.matchScore} size="md" />
                      <p className="text-xs text-neutral-500 mt-2">Resume Match Score</p>
                    </div>

                    <div className="md:col-span-2 space-y-3">
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900">
                          {latestAnalysis.jobTitle || 'Target Role'}
                        </h3>
                        <p className="text-xs text-neutral-500 font-mono mt-0.5">
                          {latestAnalysis.resumeFileName}
                        </p>
                      </div>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {latestAnalysis.scoreExplanation}
                      </p>
                      <div className="pt-2">
                        <Link
                          to={`/results/${latestAnalysis._id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <span>Review Identified Skills & Rewrites</span>
                          <ArrowRight className="w-3 h-3 text-neutral-500" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Recent Analyses List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-neutral-900">
                    Previous Analyses ({history.length})
                  </h2>
                  <Link
                    to="/history"
                    className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
                  >
                    View All →
                  </Link>
                </div>

                <div className="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-xs divide-y divide-neutral-100">
                  {history.slice(0, 5).map((item) => (
                    <div
                      key={item._id}
                      className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-neutral-400" />
                          <h4 className="text-sm font-semibold text-neutral-900">
                            {item.jobTitle || 'Target Role'}
                          </h4>
                        </div>
                        <p className="text-xs text-neutral-400 font-mono">
                          {item.resumeFileName} • {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 bg-neutral-100 px-2.5 py-1 rounded-md text-xs font-semibold text-neutral-800">
                          <span>Match Score:</span>
                          <span className={item.matchScore >= 75 ? 'text-orange-600 font-bold' : ''}>
                            {item.matchScore}%
                          </span>
                        </div>
                        <Link
                          to={`/results/${item._id}`}
                          className="text-xs font-medium text-neutral-900 hover:text-orange-600 px-3 py-1.5 rounded-md border border-neutral-200 hover:border-neutral-300 transition-colors"
                        >
                          Report
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
