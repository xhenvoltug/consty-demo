'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  Users, 
  Package, 
  Truck,
  DollarSign,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed, animationsEnabled } = useApp();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'Projects', icon: FolderKanban, href: '/projects' },
    { name: 'Tasks', icon: CheckSquare, href: '/tasks' },
    { name: 'Team', icon: Users, href: '/team' },
    { name: 'Materials', icon: Package, href: '/materials' },
    { name: 'Machines', icon: Truck, href: '/machines' },
    { name: 'Budget & Expenses', icon: DollarSign, href: '/expenses' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ];

  const isActive = (href) => pathname === href;

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? '80px' : '280px' }}
      transition={{ duration: animationsEnabled ? 0.3 : 0 }}
      className="bg-primary-50 dark:bg-gray-900 border-r border-primary-200 dark:border-gray-800 flex flex-col fixed left-0 top-16 bottom-0 z-30 shadow-sm dark:shadow-2xl dark:shadow-black/50"
    >
      <div className="flex-1 py-6 overflow-y-auto">
        <nav className="px-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center px-3 py-3 rounded-lg transition-all duration-elegant group
                  ${active 
                    ? 'bg-gradient-primary text-secondary-100 shadow-glow-primary' 
                    : 'text-primary-600 dark:text-gray-300 hover:bg-secondary-50 dark:hover:bg-gray-800 hover:text-primary-700 dark:hover:text-gray-100'
                  }
                  ${sidebarCollapsed ? 'justify-center' : ''}
                `}
              >
                <Icon className={`${sidebarCollapsed ? '' : 'mr-3'} h-5 w-5 flex-shrink-0 ${active ? '' : 'group-hover:scale-110 transition-transform'}`} />
                <AnimatePresence>
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: animationsEnabled ? 0.2 : 0 }}
                      className="font-semibold whitespace-nowrap overflow-hidden"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-primary-200 dark:border-gray-800">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="w-full flex items-center justify-center px-3 py-2 rounded-lg bg-primary-100 dark:bg-gray-800 hover:bg-gradient-primary hover:text-secondary-100 hover:shadow-glow-primary text-primary-600 dark:text-gray-300 transition-all duration-elegant"
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <>
              <ChevronLeft className="h-5 w-5 mr-2" />
              <span className="text-sm font-semibold">Collapse</span>
            </>
          )}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
