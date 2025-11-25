'use client';

import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  CheckSquare, 
  DollarSign,
  FolderKanban,
  Package,
  Truck,
  AlertCircle
} from 'lucide-react';
import { mockDashboardStats, mockProjects, mockTasks } from '@/data/mockData';
import { formatCurrency, getStatusColor, getPriorityColor } from '@/utils/helpers';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Projects',
      value: mockDashboardStats.totalProjects,
      change: '+12%',
      icon: FolderKanban,
      color: 'bg-gradient-primary',
    },
    {
      title: 'Active Tasks',
      value: mockDashboardStats.activeTasks,
      change: '+8%',
      icon: CheckSquare,
      color: 'bg-gradient-accent',
    },
    {
      title: 'Team Members',
      value: mockDashboardStats.teamMembers,
      change: '+3%',
      icon: Users,
      color: 'bg-gradient-aqua',
    },
    {
      title: 'Total Budget',
      value: formatCurrency(mockDashboardStats.totalBudget),
      change: '+15%',
      icon: DollarSign,
      color: 'bg-gradient-cyber',
    },
  ];

  const budgetData = [
    { name: 'Jan', budget: 4000000, spent: 2400000 },
    { name: 'Feb', budget: 5000000, spent: 3200000 },
    { name: 'Mar', budget: 6000000, spent: 4100000 },
    { name: 'Apr', budget: 5500000, spent: 3800000 },
    { name: 'May', budget: 7000000, spent: 5200000 },
    { name: 'Jun', budget: 6500000, spent: 4900000 },
  ];

  const projectStatusData = [
    { name: 'Active', value: 2, color: '#48bfe3' },
    { name: 'Planning', value: 1, color: '#9fa0ff' },
    { name: 'On Hold', value: 1, color: '#b5179e' },
    { name: 'Completed', value: 1, color: '#5390d9' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-primary-700 dark:text-gray-100">Dashboard</h1>
        <p className="text-primary-600/80 dark:text-gray-300 mt-1">
          Overview of your construction projects and key metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-elevation-md hover:shadow-elevation-xl dark:hover:shadow-2xl transition-all border border-primary-200 dark:border-gray-700 card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center shadow-glow-primary`}>
                  <Icon className="w-6 h-6 text-secondary-100" strokeWidth={2} />
                </div>
                <span className="text-sm font-semibold text-secondary-500 dark:text-secondary-400">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-primary-700 dark:text-gray-100 mb-1">
                {stat.value}
              </h3>
              <p className="text-sm font-medium text-primary-600/80 dark:text-gray-300">{stat.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Overview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-elevation-md border border-primary-200 dark:border-gray-700 hover:shadow-elevation-xl dark:hover:shadow-2xl transition-shadow"
        >
          <h2 className="text-lg font-bold text-primary-700 dark:text-gray-100 mb-4">
            Budget Overview
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={budgetData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d1d8df" className="dark:stroke-dark-400" />
              <XAxis dataKey="name" stroke="#6b7684" className="dark:stroke-dark-600" />
              <YAxis stroke="#6b7684" className="dark:stroke-dark-600" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--card)', 
                  border: '1px solid var(--border)', 
                  borderRadius: '0.75rem',
                  color: 'var(--foreground)'
                }}
              />
              <Bar dataKey="budget" fill="#0353a4" radius={[8, 8, 0, 0]} />
              <Bar dataKey="spent" fill="#48bfe3" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Project Status */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-elevation-md border border-primary-200 dark:border-gray-700 hover:shadow-elevation-xl dark:hover:shadow-2xl transition-shadow"
        >
          <h2 className="text-lg font-bold text-primary-700 dark:text-gray-100 mb-4">
            Project Status Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={projectStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {projectStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--card)', 
                  border: '1px solid var(--border)', 
                  borderRadius: '0.75rem',
                  color: 'var(--foreground)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Projects and Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl shadow-elevation-md overflow-hidden border border-primary-200 dark:border-gray-700"
        >
          <div className="p-6 border-b border-primary-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-primary-700 dark:text-gray-100">
              Active Projects
            </h2>
          </div>
          <div className="divide-y divide-primary-200 dark:divide-gray-700">
            {mockProjects.filter(p => p.status === 'active').map((project) => (
              <div key={project.id} className="p-4 hover:bg-secondary-50 dark:hover:bg-gray-700/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-primary-700 dark:text-gray-100">
                    {project.name}
                  </h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-primary-600/80 dark:text-gray-300">
                  <span>{project.client}</span>
                  <span className="font-medium">{project.completion_percentage}% Complete</span>
                </div>
                <div className="mt-2 h-2 bg-primary-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-aqua transition-all duration-500 shadow-sm"
                    style={{ width: `${project.completion_percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl shadow-elevation-md overflow-hidden border border-primary-200 dark:border-gray-700"
        >
          <div className="p-6 border-b border-primary-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-primary-700 dark:text-gray-100">
              Recent Tasks
            </h2>
          </div>
          <div className="divide-y divide-primary-200 dark:divide-gray-700">
            {mockTasks.slice(0, 5).map((task) => (
              <div key={task.id} className="p-4 hover:bg-secondary-50 dark:hover:bg-gray-700/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-primary-700 dark:text-gray-100 text-sm">
                    {task.name}
                  </h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-primary-600/80 dark:text-gray-300">
                  <span>{task.project_name}</span>
                  <span className={`px-2 py-0.5 rounded-full font-semibold ${getStatusColor(task.status)}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl shadow-elevation-md border border-primary-200 dark:border-gray-700"
      >
        <div className="p-6 border-b border-primary-200 dark:border-gray-700">
          <h2 className="text-lg font-bold text-primary-700 dark:text-gray-100">
            Recent Activity
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {mockDashboardStats.recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-secondary-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4 text-secondary-600 dark:text-gray-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-primary-700 dark:text-gray-100">
                    {activity.action}
                  </p>
                  <p className="text-sm text-primary-600/80 dark:text-gray-300">
                    {activity.description}
                  </p>
                  <p className="text-xs text-primary-500 dark:text-gray-400 mt-1">
                    {activity.user} • {activity.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
