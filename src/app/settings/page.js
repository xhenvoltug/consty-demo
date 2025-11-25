'use client';

import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Palette, Type, Zap, Eye } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { showSuccessAlert } from '@/utils/alerts';

export default function SettingsPage() {
  const {
    theme,
    setTheme,
    primaryColor,
    setPrimaryColor,
    fontSize,
    setFontSize,
    animationsEnabled,
    setAnimationsEnabled,
  } = useApp();

  const colorPresets = [
    { name: 'Sky Blue', value: '#0ea5e9' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Purple', value: '#8b5cf6' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Teal', value: '#14b8a6' },
  ];

  const handleSaveSettings = () => {
    showSuccessAlert('Settings Saved', 'Your preferences have been updated successfully');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-gray-100">Settings</h1>
        <p className="text-neutral-600 dark:text-gray-300 mt-1">
          Customize your CONSTY experience
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-md border border-primary-200 dark:border-gray-700"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
              <Palette className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-gray-100">Appearance</h2>
              <p className="text-sm text-neutral-600 dark:text-gray-300">Customize visual settings</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Theme */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-gray-300 mb-3">
                Theme
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    theme === 'light'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-300 dark:border-gray-600 hover:border-primary-300'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-lg bg-white border border-gray-300 mb-2"></div>
                    <span className="text-sm font-medium text-neutral-900 dark:text-gray-100">Light</span>
                  </div>
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    theme === 'dark'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-300 dark:border-gray-600 hover:border-primary-300'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-lg bg-gray-800 border border-gray-600 mb-2"></div>
                    <span className="text-sm font-medium text-neutral-900 dark:text-gray-100">Dark</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Primary Color */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-gray-300 mb-3">
                Primary Color
              </label>
              <div className="grid grid-cols-3 gap-3">
                {colorPresets.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setPrimaryColor(color.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      primaryColor === color.value
                        ? 'border-neutral-900 dark:border-white scale-105'
                        : 'border-gray-300 dark:border-gray-600 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.value }}
                  >
                    <div className="text-primary-700 dark:text-secondary-100 text-xs font-medium drop-shadow-sm">{color.name}</div>
                  </button>
                ))}
              </div>
              <div className="mt-3">
                <label className="block text-xs text-neutral-600 dark:text-gray-400 mb-1">Custom Color</label>
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-full h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Typography Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-md border border-primary-200 dark:border-gray-700"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
              <Type className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-gray-100">Typography</h2>
              <p className="text-sm text-neutral-600 dark:text-gray-300">Adjust text display</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-gray-300 mb-3">
                Font Size
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['small', 'medium', 'large'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      fontSize === size
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:border-primary-300'
                    }`}
                  >
                    <span className="text-sm font-medium text-neutral-900 dark:text-gray-100 capitalize">
                      {size}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-neutral-600 dark:text-gray-400 mb-2">Preview</p>
              <div className={`p-4 bg-gray-50 dark:bg-gray-700 rounded-lg ${
                fontSize === 'small' ? 'text-sm' : fontSize === 'large' ? 'text-lg' : 'text-base'
              }`}>
                <p className="font-semibold text-neutral-900 dark:text-gray-100 mb-1">Sample Heading</p>
                <p className="text-neutral-600 dark:text-gray-300">This is how your text will appear in the application with the selected font size.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Performance Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-md border border-primary-200 dark:border-gray-700"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-gray-100">Performance</h2>
              <p className="text-sm text-neutral-600 dark:text-gray-300">Optimize app performance</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex-1">
                <h3 className="text-sm font-medium text-neutral-900 dark:text-gray-100 mb-1">
                  Enable Animations
                </h3>
                <p className="text-xs text-neutral-600 dark:text-gray-400">
                  Smooth transitions and motion effects
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={animationsEnabled}
                  onChange={(e) => setAnimationsEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 dark:bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </motion.div>

        {/* Display Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-md border border-primary-200 dark:border-gray-700"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
              <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-gray-100">Display</h2>
              <p className="text-sm text-neutral-600 dark:text-gray-300">Control visibility options</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-neutral-600 dark:text-gray-400">
              Display settings will be available in future updates.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSaveSettings}
          className="px-6 py-3 bg-gradient-primary text-secondary-100 rounded-lg font-medium shadow-glow-primary hover:shadow-elevation-lg transition-all"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}
