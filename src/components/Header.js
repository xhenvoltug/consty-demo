'use client';

import Link from 'next/link';
import { Bell, Search, Moon, Sun } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useState } from 'react';

const Header = () => {
  const { theme, setTheme } = useApp();
  const [notifications] = useState(3);

  return (
    <header className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-primary-200 dark:border-gray-800 fixed top-0 left-0 right-0 z-40 shadow-sm dark:shadow-2xl">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow-primary group-hover:scale-110 transition-transform duration-elegant">
              <svg className="w-6 h-6 text-secondary-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <span className="text-xl font-bold gradient-text">
              CONSTY
            </span>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-400 dark:text-secondary-400" />
              <input
                type="text"
                placeholder="Search projects, tasks, team..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border-2 border-primary-200 dark:border-gray-700 bg-primary-50 dark:bg-gray-800 text-primary-700 dark:text-gray-100 placeholder:text-primary-400 dark:placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-secondary-500/20 dark:focus:ring-secondary-500/30 focus:border-secondary-500 transition-all"
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-lg hover:bg-primary-100 dark:hover:bg-gray-800 text-primary-600 dark:text-secondary-400 hover:text-primary-700 dark:hover:text-secondary-300 transition-all duration-elegant"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-primary-100 dark:hover:bg-gray-800 text-primary-600 dark:text-secondary-400 hover:text-primary-700 dark:hover:text-secondary-300 transition-all duration-elegant">
              <Bell className="h-5 w-5" />
              {notifications > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-accent-800 dark:bg-accent-700 rounded-full text-xs text-secondary-100 flex items-center justify-center shadow-glow-hot animate-pulse">
                  {notifications}
                </span>
              )}
            </button>

            {/* User Profile */}
            <div className="flex items-center space-x-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold text-primary-700 dark:text-gray-100">Admin User</p>
                <p className="text-xs text-primary-400 dark:text-gray-400">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-cyber flex items-center justify-center text-secondary-100 font-semibold shadow-glow-secondary hover:scale-110 transition-transform duration-elegant cursor-pointer">
                AU
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
