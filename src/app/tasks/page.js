'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Calendar, User } from 'lucide-react';
import { mockTasks } from '@/data/mockData';
import { formatDate, getStatusColor, getPriorityColor } from '@/utils/helpers';

export default function TasksPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredTasks = mockTasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8 mb-12">
        <div className="space-y-4">
          <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-700 via-blue-600 to-cyan-500 dark:from-purple-400 dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent leading-tight">
            Tasks
          </h1>
          <p className="text-xl text-slate-600/80 dark:text-slate-300/90 leading-relaxed font-medium max-w-2xl">
            Track and manage all project tasks with intelligent workflows and real-time collaboration
          </p>
        </div>
        <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:from-purple-700 hover:via-blue-700 hover:to-cyan-600 text-white rounded-2xl font-bold text-lg shadow-[0_15px_40px_rgba(116,0,184,0.3)] hover:shadow-[0_20px_50px_rgba(116,0,184,0.4)] hover:scale-105 transition-all duration-300 ease-out backdrop-blur-sm">
          <Plus className="w-6 h-6 mr-3" />
          New Task
        </button>
      </div>

      <div className="bg-white/20 dark:bg-slate-800/30 backdrop-blur-xl rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white/30 dark:border-slate-600/30 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-slate-500 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl border border-white/40 dark:border-slate-600/40 bg-white/50 dark:bg-slate-700/50 backdrop-blur-md text-slate-800 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 focus:bg-white/70 dark:focus:bg-slate-600/70 text-lg font-medium transition-all duration-300"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-6 py-4 rounded-2xl border border-white/40 dark:border-slate-600/40 bg-white/50 dark:bg-slate-700/50 backdrop-blur-md text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 focus:bg-white/70 dark:focus:bg-slate-600/70 text-lg font-medium transition-all duration-300"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="bg-white/20 dark:bg-slate-800/30 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden border border-white/30 dark:border-slate-600/30">
        <table className="min-w-full divide-y divide-white/30 dark:divide-slate-600/30">
          <thead className="bg-white/10 dark:bg-slate-700/20 backdrop-blur-md">
            <tr>
              <th className="px-8 py-6 text-left text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Task</th>
              <th className="px-8 py-6 text-left text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Project</th>
              <th className="px-8 py-6 text-left text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Status</th>
              <th className="px-8 py-6 text-left text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Priority</th>
              <th className="px-8 py-6 text-left text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Assigned To</th>
              <th className="px-8 py-6 text-left text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Due Date</th>
              <th className="px-8 py-6 text-left text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Progress</th>
            </tr>
          </thead>
          <tbody className="bg-white/10 dark:bg-slate-800/20 backdrop-blur-md divide-y divide-white/20 dark:divide-slate-600/20">
            {filteredTasks.map((task, index) => (
              <motion.tr
                key={task.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-white/20 dark:hover:bg-slate-700/30 cursor-pointer transition-all duration-300 ease-out"
              >
                <td className="px-8 py-6 whitespace-nowrap">
                  <div className="text-base font-bold text-slate-800 dark:text-slate-200">{task.name}</div>
                  <div className="text-base text-slate-600 dark:text-slate-400 font-medium">{task.description}</div>
                </td>
                <td className="px-8 py-6 whitespace-nowrap text-base font-semibold text-slate-700 dark:text-slate-300">
                  {task.project_name}
                </td>
                <td className="px-8 py-6 whitespace-nowrap">
                  <span className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md ${getStatusColor(task.status)} shadow-md`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-8 py-6 whitespace-nowrap">
                  <span className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md ${getPriorityColor(task.priority)} shadow-md`}>
                    {task.priority}
                  </span>
                </td>
                <td className="px-8 py-6 whitespace-nowrap">
                  <div className="flex items-center">
                    <User className="w-5 h-5 mr-3 text-purple-500" />
                    <span className="text-base font-semibold text-slate-800 dark:text-slate-200">{task.assigned_to}</span>
                  </div>
                </td>
                <td className="px-8 py-6 whitespace-nowrap text-base font-semibold text-slate-700 dark:text-slate-300">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-3 text-blue-500" />
                    {formatDate(task.planned_end_date)}
                  </div>
                </td>
                <td className="px-8 py-6 whitespace-nowrap">
                  <div className="flex items-center space-x-3">
                    <div className="w-20 bg-slate-200/50 dark:bg-slate-700/50 rounded-full h-3 backdrop-blur-sm overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 h-3 rounded-full transition-all duration-700 ease-out shadow-[0_4px_20px_rgba(147,51,234,0.3)]"
                        style={{ width: `${task.completion_percentage}%` }}
                      />
                    </div>
                    <span className="text-base font-bold bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent">{task.completion_percentage}%</span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
