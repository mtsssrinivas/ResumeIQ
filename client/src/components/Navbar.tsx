import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';
import { Sparkles, ArrowRight, LogOut, LayoutDashboard, FileText } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-orange-400" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-lg tracking-tight text-neutral-900">
              ResumeIQ
            </span>
            <span className="text-[10px] uppercase font-semibold tracking-wider px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-600 border border-neutral-200">
              AI
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          <a
            href="#features"
            className="hover:text-neutral-900 transition-colors"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="hover:text-neutral-900 transition-colors"
          >
            How it works
          </a>
          <Link
            to="/analyze"
            className="hover:text-neutral-900 transition-colors flex items-center gap-1"
          >
            <span>Analyze</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
          </Link>
          <a
            href="#preview"
            className="hover:text-neutral-900 transition-colors"
          >
            Preview
          </a>
        </nav>

        {/* Right CTA / Auth controls */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 px-3 py-1.5 rounded-md hover:bg-neutral-100 transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 text-neutral-500" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/analyze"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-neutral-900 hover:bg-neutral-800 text-white px-3.5 py-2 rounded-lg transition-all shadow-sm"
              >
                <FileText className="w-3.5 h-3.5 text-orange-400" />
                <span>Analyze Resume</span>
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                title="Log out"
                className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors px-2 py-1"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-1.5 text-sm font-medium bg-neutral-900 hover:bg-neutral-800 text-white px-4 py-2 rounded-lg transition-all shadow-sm group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-300 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
