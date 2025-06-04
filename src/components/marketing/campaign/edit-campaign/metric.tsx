import React from 'react'
import { MetricCardProps } from '../../../types';



export const MetricCard: React.FC<MetricCardProps> = ({ icon, label, value, subtitle, color }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200">
    <div className="flex items-center justify-between mb-4">
      <span className="text-sm font-medium text-gray-600">{label}</span>
      <div className={`p-2 rounded-lg ${color}`}>
        {icon}
      </div>
    </div>
    <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
    {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
  </div>
);
