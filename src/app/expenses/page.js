'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, DollarSign, Calendar } from 'lucide-react';
import { mockExpenses, mockBudgetCategories } from '@/data/mockData';
import { formatCurrency, formatDate, getStatusColor } from '@/utils/helpers';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export default function ExpensesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExpenses = mockExpenses.filter(expense =>
    expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.project_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-gray-100">Budget & Expenses</h1>
          <p className="text-neutral-600 dark:text-gray-300 mt-1">
            Track project budgets and expenses
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-gradient-primary text-secondary-100 rounded-lg font-medium shadow-glow-primary hover:shadow-elevation-lg transition-all">
          <Plus className="w-5 h-5 mr-2" />
          Add Expense
        </button>
      </div>

      {/* Budget Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-primary-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-gray-100 mb-4">Budget Categories</h2>
          <div className="space-y-4">
            {mockBudgetCategories.map((category) => (
              <div key={category.id} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600 dark:text-gray-400">{category.name}</span>
                  <span className="font-medium text-neutral-900 dark:text-gray-100">
                    {formatCurrency(category.spent)} / {formatCurrency(category.allocated)}
                  </span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 transition-all duration-500"
                    style={{ width: `${(category.spent / category.allocated) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-primary-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-gray-100 mb-4">Budget Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={mockBudgetCategories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="allocated"
              >
                {mockBudgetCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-primary-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-600 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Search expenses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-neutral-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 transition-all"
          />
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl shadow-sm overflow-hidden border border-primary-200 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white/95 dark:bg-gray-800/95 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredExpenses.map((expense, index) => (
              <motion.tr
                key={expense.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
              >
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-neutral-900 dark:text-gray-100">{expense.description}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{expense.payment_method}</div>
                </td>
                <td className="px-6 py-4 text-sm text-neutral-600 dark:text-gray-300">
                  {expense.project_name}
                </td>
                <td className="px-6 py-4 text-sm text-neutral-600 dark:text-gray-300">
                  {expense.category}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-1 text-neutral-600 dark:text-gray-400" />
                    <span className="text-sm font-semibold text-neutral-900 dark:text-gray-100">
                      {formatCurrency(expense.amount)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-neutral-600 dark:text-gray-300">
                    <Calendar className="w-4 h-4 mr-2" />
                    {formatDate(expense.expense_date)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}>
                    {expense.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
