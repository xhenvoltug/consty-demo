'use client';

import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import { useApp } from '@/context/AppContext';

export default function DashboardLayout({ children }) {
  const { sidebarCollapsed } = useApp();

  return (
    <div className="min-h-screen bg-primary-50 dark:bg-gray-950">
      <Header />
      <Sidebar />
      <main
        className={`transition-all duration-elegant pt-16 ${
          sidebarCollapsed ? 'ml-20' : 'ml-72'
        }`}
        style={{ minHeight: 'calc(100vh - 4rem)' }}
      >
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
