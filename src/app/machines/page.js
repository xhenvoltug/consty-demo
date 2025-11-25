'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Truck, Wrench } from 'lucide-react';
import { mockMachines } from '@/data/mockData';
import { formatCurrency, formatDate } from '@/utils/helpers';

export default function MachinesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMachines = mockMachines.filter(machine =>
    machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    machine.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    const colors = {
      available: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      in_use: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      maintenance: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    };
    return colors[status] || 'bg-neutral-100 text-neutral-800 dark:bg-dark-100 dark:text-dark-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-dark-900">Machines & Equipment</h1>
          <p className="text-neutral-600 dark:text-dark-600 mt-1">
            Manage construction equipment and maintenance
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-gradient-primary text-secondary-100 rounded-lg font-medium shadow-glow-primary hover:shadow-elevation-lg transition-all">
          <Plus className="w-5 h-5 mr-2" />
          Add Machine
        </button>
      </div>

      <div className="bg-white dark:bg-dark-100 rounded-xl p-4 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-600 dark:text-dark-600" />
          <input
            type="text"
            placeholder="Search machines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-300 dark:border-dark-300 bg-white dark:bg-dark-200 text-neutral-900 dark:text-dark-900 focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMachines.map((machine, index) => (
          <motion.div
            key={machine.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-xl dark:hover:shadow-2xl card-hover transition-all border border-primary-200 dark:border-gray-700"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg bg-secondary-100 dark:bg-gray-700 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-secondary-600 dark:text-gray-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-900">{machine.name}</h3>
                  <p className="text-sm text-neutral-600 dark:text-dark-600">{machine.machine_code}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(machine.status)}`}>
                {machine.status.replace('_', ' ')}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <p className="text-xs text-neutral-500 dark:text-dark-500">Type</p>
                <p className="text-sm font-medium text-neutral-900 dark:text-dark-900">{machine.type}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 dark:text-dark-500">Hourly Rate</p>
                <p className="text-sm font-medium text-neutral-900 dark:text-dark-900">{formatCurrency(machine.hourly_rate)}/hr</p>
              </div>
              {machine.current_project && (
                <div>
                  <p className="text-xs text-neutral-500 dark:text-dark-500">Current Project</p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-dark-900">{machine.current_project}</p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-dark-300">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-neutral-600 dark:text-dark-600">
                  <Wrench className="w-4 h-4 mr-2" />
                  <span>Next Maintenance</span>
                </div>
                <span className="font-medium text-neutral-900 dark:text-dark-900">
                  {formatDate(machine.maintenance_due)}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
