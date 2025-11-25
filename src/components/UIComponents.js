'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  icon = null,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-elegant focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-gradient-primary text-secondary-100 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 focus:ring-primary-500',
    secondary: 'bg-gradient-sunset text-primary-700 shadow-lg shadow-secondary-500/30 hover:shadow-xl hover:shadow-secondary-500/40 focus:ring-secondary-500',
    accent: 'bg-gradient-cyber text-secondary-100 shadow-lg shadow-accent-500/30 hover:shadow-xl hover:shadow-accent-500/40 focus:ring-accent-500',
    outline: 'border-2 border-primary-500 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950/30 focus:ring-primary-500',
    ghost: 'text-neutral-700 dark:text-dark-700 hover:bg-neutral-100 dark:hover:bg-dark-200 focus:ring-neutral-500',
    glass: 'glass border border-neutral-200 dark:border-dark-300 hover:border-primary-500 hover:shadow-lg focus:ring-primary-500',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </motion.button>
  );
};

export const Card = ({ 
  children, 
  className = '', 
  hover = true,
  glass = false,
  ...props 
}) => {
  const baseStyles = glass 
    ? 'glass rounded-2xl border border-neutral-200 dark:border-dark-300' 
    : 'bg-white dark:bg-dark-100 rounded-2xl border border-neutral-200 dark:border-dark-300 shadow-md';
  
  const hoverStyles = hover ? 'card-hover' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const Badge = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  className = '' 
}) => {
  const variants = {
    primary: 'bg-primary-100 dark:bg-primary-950/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800',
    secondary: 'bg-secondary-100 dark:bg-secondary-950/30 text-secondary-700 dark:text-secondary-300 border border-secondary-200 dark:border-secondary-800',
    accent: 'bg-accent-100 dark:bg-accent-950/30 text-accent-700 dark:text-accent-300 border border-accent-200 dark:border-accent-800',
    success: 'bg-success-100 dark:bg-success-950/30 text-success-700 dark:text-success-300 border border-success-200 dark:border-success-800',
    warning: 'bg-warning-100 dark:bg-warning-950/30 text-warning-700 dark:text-warning-300 border border-warning-200 dark:border-warning-800',
    error: 'bg-error-100 dark:bg-error-950/30 text-error-700 dark:text-error-300 border border-error-200 dark:border-error-800',
    neutral: 'bg-neutral-100 dark:bg-dark-200 text-neutral-700 dark:text-dark-700 border border-neutral-200 dark:border-dark-300',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={`inline-flex items-center font-semibold rounded-full ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

export const Input = ({ 
  label, 
  error, 
  icon = null,
  className = '',
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-neutral-700 dark:text-dark-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-dark-500">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full px-4 py-3 ${icon ? 'pl-12' : ''} 
            bg-white dark:bg-dark-100 
            border-2 border-neutral-300 dark:border-dark-300 
            rounded-xl 
            text-neutral-900 dark:text-dark-900
            placeholder:text-neutral-400 dark:placeholder:text-dark-500
            focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
            transition-all duration-fast
            ${error ? 'border-error-500 focus:border-error-500 focus:ring-error-500/10' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-error-600 dark:text-error-400">{error}</p>
      )}
    </div>
  );
};

export const Select = ({ 
  label, 
  error, 
  options = [],
  className = '',
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-neutral-700 dark:text-dark-700 mb-2">
          {label}
        </label>
      )}
      <select
        className={`
          w-full px-4 py-3 
          bg-white dark:bg-dark-100 
          border-2 border-neutral-300 dark:border-dark-300 
          rounded-xl 
          text-neutral-900 dark:text-dark-900
          focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
          transition-all duration-fast
          ${error ? 'border-error-500 focus:border-error-500 focus:ring-error-500/10' : ''}
          ${className}
        `}
        {...props}
      >
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-2 text-sm text-error-600 dark:text-error-400">{error}</p>
      )}
    </div>
  );
};

export const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children,
  size = 'md'
}) => {
  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-0/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={`relative w-full ${sizes[size]} bg-white dark:bg-dark-100 rounded-3xl shadow-2xl border border-neutral-200 dark:border-dark-300`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-dark-300">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-dark-900">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-dark-200 transition-colors"
          >
            <X className="w-5 h-5 text-neutral-600 dark:text-dark-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Toast = ({ 
  message, 
  type = 'info',
  isVisible,
  onClose 
}) => {
  if (!isVisible) return null;

  const types = {
    success: 'bg-secondary-500 text-primary-700',
    error: 'bg-accent-700 text-secondary-100',
    warning: 'bg-tertiary-400 text-primary-700',
    info: 'bg-primary-500 text-secondary-100',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl ${types[type]}`}
    >
      <div className="flex items-center gap-3">
        <p className="font-semibold">{message}</p>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export const ProgressBar = ({ 
  value, 
  max = 100,
  variant = 'primary',
  size = 'md',
  showLabel = false,
  className = ''
}) => {
  const percentage = (value / max) * 100;

  const variants = {
    primary: 'bg-gradient-primary',
    secondary: 'bg-gradient-sunset',
    accent: 'bg-gradient-cyber',
    success: 'bg-success-500',
  };

  const sizes = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between mb-2">
          <span className="text-sm font-semibold text-neutral-700 dark:text-dark-700">Progress</span>
          <span className="text-sm font-semibold text-neutral-600 dark:text-dark-600">{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div className={`w-full bg-neutral-200 dark:bg-dark-300 rounded-full overflow-hidden ${sizes[size]} ${className}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={`h-full ${variants[variant]} rounded-full`}
        />
      </div>
    </div>
  );
};

export const Skeleton = ({ 
  variant = 'text',
  width = '100%',
  height,
  className = ''
}) => {
  const variants = {
    text: 'h-4 rounded',
    title: 'h-8 rounded',
    avatar: 'w-12 h-12 rounded-full',
    card: 'h-64 rounded-2xl',
  };

  const computedHeight = height || (variant === 'text' ? '1rem' : variant === 'title' ? '2rem' : variant === 'avatar' ? '3rem' : '16rem');

  return (
    <div 
      className={`animate-shimmer ${variants[variant]} ${className}`}
      style={{ width, height: computedHeight }}
    />
  );
};

export const Tooltip = ({ 
  children, 
  content,
  position = 'top'
}) => {
  const positions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div className="relative inline-block group">
      {children}
      <div className={`absolute ${positions[position]} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50`}>
        <div className="px-3 py-2 bg-dark-0 text-secondary-100 text-sm rounded-lg shadow-lg whitespace-nowrap">
          {content}
        </div>
      </div>
    </div>
  );
};

export const Tabs = ({ 
  tabs = [], 
  activeTab, 
  onChange 
}) => {
  return (
    <div className="flex gap-2 p-1 bg-neutral-100 dark:bg-dark-200 rounded-xl">
      {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={() => onChange(tab.value)}
          className={`
            flex-1 px-4 py-2.5 rounded-lg font-semibold transition-all duration-elegant
            ${activeTab === tab.value 
              ? 'bg-white dark:bg-dark-100 text-primary-600 dark:text-primary-400 shadow-md' 
              : 'text-neutral-600 dark:text-dark-600 hover:text-neutral-900 dark:hover:text-dark-900'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export const Divider = ({ 
  text = null,
  className = '' 
}) => {
  if (text) {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <div className="flex-1 h-px bg-neutral-200 dark:bg-dark-300" />
        <span className="text-sm text-neutral-500 dark:text-dark-500 font-medium">{text}</span>
        <div className="flex-1 h-px bg-neutral-200 dark:bg-dark-300" />
      </div>
    );
  }

  return <div className={`h-px bg-neutral-200 dark:bg-dark-300 ${className}`} />;
};
