'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Package, AlertTriangle } from 'lucide-react';
import { mockMaterials } from '@/data/mockData';
import { formatCurrency, formatNumber } from '@/utils/helpers';

export default function MaterialsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMaterials = mockMaterials.filter(material =>
    material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockStatus = (material) => {
    if (material.quantity_available === 0) return { text: 'Out of Stock', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' };
    if (material.quantity_available < material.reorder_level) return { text: 'Low Stock', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' };
    return { text: 'In Stock', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-gray-100">Materials</h1>
          <p className="text-neutral-600 dark:text-gray-300 mt-1">
            Manage construction materials and inventory
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-gradient-primary text-secondary-100 rounded-lg font-medium shadow-glow-primary hover:shadow-elevation-lg transition-all">
          <Plus className="w-5 h-5 mr-2" />
          Add Material
        </button>
      </div>

      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-primary-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-600 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Search materials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-neutral-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredMaterials.map((material, index) => {
          const status = getStockStatus(material);
          return (
            <motion.div
              key={material.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-xl dark:hover:shadow-2xl card-hover transition-all border border-primary-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-gray-700 flex items-center justify-center">
                    <Package className="w-6 h-6 text-primary-600 dark:text-gray-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-gray-100">{material.name}</h3>
                    <p className="text-sm text-neutral-600 dark:text-gray-400">{material.material_code}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.color}`}>
                  {status.text}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Category</p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-gray-100">{material.category}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Unit</p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-gray-100">{material.unit}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Unit Price</p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-gray-100">{formatCurrency(material.unit_price)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Supplier</p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-gray-100">{material.supplier}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-neutral-600 dark:text-gray-400">Available Stock</span>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-gray-100">
                    {formatNumber(material.quantity_available)} {material.unit}
                  </span>
                </div>
                {material.quantity_available < material.reorder_level && (
                  <div className="flex items-center text-xs text-yellow-600 dark:text-yellow-400 mt-2">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    <span>Below reorder level ({formatNumber(material.reorder_level)})</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
