'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Mail, Phone, Briefcase } from 'lucide-react';
import { mockTeamMembers } from '@/data/mockData';
import { getInitials } from '@/utils/helpers';

export default function TeamPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = mockTeamMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-gray-100">Team Members</h1>
          <p className="text-neutral-600 dark:text-gray-300 mt-1">
            Manage team members and their roles
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-gradient-primary text-secondary-100 rounded-lg font-medium shadow-glow-primary hover:shadow-elevation-lg transition-all">
          <Plus className="w-5 h-5 mr-2" />
          Add Member
        </button>
      </div>

      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-primary-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-600 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Search team members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-neutral-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-xl dark:hover:shadow-2xl card-hover transition-all border border-primary-200 dark:border-gray-700"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-cyber flex items-center justify-center text-secondary-100 font-bold text-xl shadow-glow-primary">
                {getInitials(member.name)}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-gray-100">{member.name}</h3>
                <p className="text-sm text-neutral-600 dark:text-gray-400">{member.role}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center text-sm text-neutral-600 dark:text-gray-300">
                <Mail className="w-4 h-4 mr-2" />
                <span>{member.email}</span>
              </div>
              <div className="flex items-center text-sm text-neutral-600 dark:text-gray-300">
                <Phone className="w-4 h-4 mr-2" />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center text-sm text-neutral-600 dark:text-gray-300">
                <Briefcase className="w-4 h-4 mr-2" />
                <span>{member.department}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600 dark:text-gray-400">Active Projects</span>
                <span className="text-sm font-semibold text-neutral-900 dark:text-gray-100">{member.projects}</span>
              </div>
            </div>

            <div className="mt-4">
              <button className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-neutral-700 dark:text-gray-300 text-sm font-medium">
                View Profile
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
