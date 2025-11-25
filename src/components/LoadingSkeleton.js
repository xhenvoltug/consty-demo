'use client';

import { useApp } from '@/context/AppContext';

const LoadingSkeleton = ({ type = 'card' }) => {
  const { animationsEnabled } = useApp();
  const animationClass = animationsEnabled ? 'animate-shimmer' : '';

  if (type === 'card') {
    return (
      <div className={`bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-transparent dark:border-gray-700 ${animationClass}`}>
        <div className="h-4 bg-primary-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="h-8 bg-primary-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
        <div className="h-3 bg-primary-200 dark:bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-3 bg-primary-200 dark:bg-gray-700 rounded w-3/4"></div>
      </div>
    );
  }

  if (type === 'table') {
    return (
      <div className={`bg-white dark:bg-dark-100 rounded-xl shadow-sm ${animationClass}`}>
        <div className="p-4 border-b border-neutral-200 dark:border-dark-300">
          <div className="h-4 bg-neutral-200 dark:bg-dark-300 rounded w-1/4"></div>
        </div>
        <div className="p-4 space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex space-x-4">
              <div className="h-10 bg-neutral-200 dark:bg-dark-300 rounded w-1/4"></div>
              <div className="h-10 bg-neutral-200 dark:bg-dark-300 rounded w-1/4"></div>
              <div className="h-10 bg-neutral-200 dark:bg-dark-300 rounded w-1/4"></div>
              <div className="h-10 bg-neutral-200 dark:bg-dark-300 rounded w-1/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'stats') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-transparent dark:border-gray-700 ${animationClass}`}>
            <div className="h-4 bg-primary-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-primary-200 dark:bg-gray-700 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-transparent dark:border-gray-700 ${animationClass}`}>
      <div className="space-y-4">
        <div className="h-4 bg-primary-200 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-primary-200 dark:bg-gray-700 rounded w-1/2"></div>
        <div className="h-4 bg-primary-200 dark:bg-gray-700 rounded w-5/6"></div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
