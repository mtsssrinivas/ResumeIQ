import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar.js';
import { Sidebar } from '../components/Sidebar.js';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal.js';
import { resumeService } from '../services/resumeService.js';
import { AnalysisSummary } from '../types/index.js';
import {
  FileText,
  Clock,
  Trash2,
  ExternalLink,
  Search,
  PlusCircle,
  AlertCircle,
} from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<AnalysisSummary[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Deletion modal state
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchHistory = async () => {
    try {
      const res = await resumeService.getHistory();
      setHistory(res.data);
    } catch (err: any) {
      setError('Failed to fetch analysis history.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDelete = async () => {
    if (!deleteTargetId) return;
    setIsDeleting(true);
    try {
      await resumeService.deleteAnalysis(deleteTargetId);
      setHistory((prev) => prev.filter((item) => item._id !== deleteTargetId));
      setDeleteTargetId(null);
    } catch (err: any) {
      alert('Failed to delete analysis record.');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredHistory = history.filter((item) => {
    const q = searchQuery.toLowerCase();
    const title = (item.jobTitle || '').toLowerCase();
    const file = (item.resumeFileName || '').toLowerCase();
    return title.includes(q) || file.includes(q);
  });

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <div className="hidden md:block">
          <Sidebar />
        </div>

        <main className="flex-1 p-6 sm:p-8 space-y-6 max-w-5xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Analysis History
              </h1>
              <p className="text-sm text-neutral-500 mt-1">
                Review your previous resume analyses, match ratings, and actionable reports.
              </p>
            </div>

            <Link
              to="/analyze"
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition-all text-sm shrink-0"
            >
              <PlusCircle className="w-4 h-4 text-orange-400" />
              <span>New Analysis</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by role title or filename..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors shadow-2xs"
            />
          </div>

          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-3">
              <div className="w-8 h-8 border-2 border-neutral-300 border-t-neutral-900 rounded-full animate-spin"></div>
              <p className="text-xs text-neutral-500">Loading analysis history...</p>
            </div>
          ) : history.length === 0 ? (
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-10 text-center max-w-lg mx-auto shadow-sm space-y-4 my-8">
              <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center mx-auto text-neutral-500">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-neutral-900">
                No analyses saved yet
              </h3>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Once you evaluate a resume against a target job description, your
                reports will appear here for future reference.
              </p>
              <Link
                to="/analyze"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-neutral-900 text-white px-4 py-2 rounded-lg"
              >
                Analyze a Resume Now
              </Link>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="bg-white border border-neutral-200 rounded-xl p-8 text-center text-neutral-500 text-sm">
              No analyses matching "{searchQuery}".
            </div>
          ) : (
            <div className="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-xs divide-y divide-neutral-100">
              {filteredHistory.map((item) => (
                <div
                  key={item._id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/60 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-neutral-400 shrink-0" />
                      <h3 className="text-sm font-bold text-neutral-900 truncate">
                        {item.jobTitle || 'Target Role'}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-neutral-500 font-mono">
                      <span className="truncate max-w-xs">{item.resumeFileName}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3 text-neutral-400" />
                        {new Date(item.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right mr-2">
                      <span
                        className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                          item.matchScore >= 80
                            ? 'bg-orange-50 text-orange-700 border-orange-200'
                            : item.matchScore >= 60
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-neutral-100 text-neutral-700 border-neutral-200'
                        }`}
                      >
                        {item.matchScore}% Match
                      </span>
                    </div>

                    <Link
                      to={`/results/${item._id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-800 transition-colors"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => setDeleteTargetId(item._id)}
                      className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete this analysis"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <DeleteConfirmModal
        isOpen={!!deleteTargetId}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTargetId(null)}
        isDeleting={isDeleting}
      />
    </div>
  );
};
