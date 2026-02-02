
import React from 'react';
import { ClassStats } from '../types';

interface GradeStatsProps {
  stats: ClassStats;
}

const GradeStats: React.FC<GradeStatsProps> = ({ stats }) => {
  const statCards = [
    { label: 'Average Score', value: stats.average.toFixed(1), color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Highest Score', value: stats.highest, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Lowest Score', value: stats.lowest, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Total Students', value: stats.count, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {statCards.map((stat, idx) => (
        <div key={idx} className={`${stat.bg} p-6 rounded-2xl shadow-sm border border-white/50 transition-all hover:shadow-md`}>
          <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
          <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default GradeStats;
