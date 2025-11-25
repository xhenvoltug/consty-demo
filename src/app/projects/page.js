'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, MapPin, Calendar } from 'lucide-react';
import { mockProjects } from '@/data/mockData';
import { formatCurrency, formatDate, getStatusColor, getPriorityColor } from '@/utils/helpers';
import LoadingSkeleton from '@/components/LoadingSkeleton';

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8 mb-12">
        <div className="space-y-4">
          <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-700 via-blue-600 to-cyan-500 dark:from-purple-400 dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent leading-tight">
            Projects
          </h1>
          <p className="text-xl text-slate-600/80 dark:text-slate-300/90 leading-relaxed font-medium max-w-2xl">
            Manage and monitor all construction projects with powerful insights and real-time collaboration
          </p>
        </div>
        <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:from-purple-700 hover:via-blue-700 hover:to-cyan-600 text-white rounded-2xl font-bold text-lg shadow-[0_15px_40px_rgba(116,0,184,0.3)] hover:shadow-[0_20px_50px_rgba(116,0,184,0.4)] hover:scale-105 transition-all duration-300 ease-out backdrop-blur-sm">
          <Plus className="w-6 h-6 mr-3" />
          New Project
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white/20 dark:bg-slate-800/30 backdrop-blur-xl rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white/30 dark:border-slate-600/30 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-slate-500 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Search projects..."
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
            <option value="planning">Planning</option>
            <option value="active">Active</option>
            <option value="on_hold">On Hold</option>
            <option value="completed">Completed</option>
          </select>
          <button className="inline-flex items-center justify-center px-6 py-4 border border-white/40 dark:border-slate-600/40 rounded-2xl bg-white/30 dark:bg-slate-700/40 backdrop-blur-md hover:bg-white/50 dark:hover:bg-slate-600/60 transition-all duration-300 text-slate-700 dark:text-slate-200 font-semibold text-lg">
            <Filter className="w-6 h-6 mr-3" />
            More Filters
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <LoadingSkeleton type="stats" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/20 dark:bg-slate-800/30 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_80px_rgba(116,0,184,0.15)] hover:scale-[1.02] transition-all duration-500 ease-out overflow-hidden border border-white/30 dark:border-slate-600/30 hover:bg-white/30 dark:hover:bg-slate-700/40 hover:border-white/50 dark:hover:border-slate-500/50"
            >
              {/* Project Header */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-200 dark:to-slate-400 bg-clip-text text-transparent mb-2">
                      {project.name}
                    </h3>
                    <p className="text-base font-medium text-slate-600 dark:text-slate-400">
                      {project.project_code}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md ${getStatusColor(project.status)} shadow-md`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-base font-medium text-slate-600 dark:text-slate-300 mb-8 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Details */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center text-base font-semibold text-slate-600 dark:text-slate-300">
                    <MapPin className="w-5 h-5 mr-3 text-purple-500" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center text-base font-semibold text-slate-600 dark:text-slate-300">
                    <Calendar className="w-5 h-5 mr-3 text-blue-500" />
                    <span>{formatDate(project.start_date)} - {formatDate(project.planned_end_date)}</span>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-8">
                  <div className="flex items-center justify-between text-base mb-4">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Progress</span>
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent">
                      {project.completion_percentage}%
                    </span>
                  </div>
                  <div className="h-3 bg-slate-200/50 dark:bg-slate-700/50 rounded-full overflow-hidden backdrop-blur-sm">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 transition-all duration-700 ease-out rounded-full shadow-[0_4px_20px_rgba(147,51,234,0.3)]"
                      style={{ width: `${project.completion_percentage}%` }}
                    />
                  </div>
                </div>

                {/* Budget */}
                <div className="flex items-center justify-between py-6 border-t border-white/30 dark:border-slate-600/30 bg-white/10 dark:bg-slate-700/20 rounded-2xl px-6 -mx-2">
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Budget</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-slate-200">
                      {formatCurrency(project.total_budget)}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Spent</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-slate-200">
                      {formatCurrency(project.current_spent)}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Team</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-slate-200">
                      {project.team_size}
                    </p>
                  </div>
                </div>

                {/* Priority Badge */}
                <div className="mt-6">
                  <span className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md ${getPriorityColor(project.priority)} shadow-md`}>
                    {project.priority} priority
                  </span>
                </div>
              </div>

              {/* Project Footer */}
              <div className="px-8 py-6 bg-white/10 dark:bg-slate-700/20 backdrop-blur-md border-t border-white/30 dark:border-slate-600/30 flex items-center justify-between">
                <span className="text-base font-bold text-slate-700 dark:text-slate-300">
                  {project.client}
                </span>
                <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl font-bold text-sm shadow-[0_8px_25px_rgba(147,51,234,0.3)] hover:shadow-[0_12px_35px_rgba(147,51,234,0.4)] hover:scale-105 transition-all duration-300">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {filteredProjects.length === 0 && !loading && (
        <div className="text-center py-16 bg-white/20 dark:bg-slate-800/30 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white/30 dark:border-slate-600/30">
          <p className="text-xl font-semibold text-slate-600 dark:text-slate-400">No projects found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
