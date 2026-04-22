import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BoxIcon } from 'lucide-react';
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: BoxIcon;
  trend?: number;
  trendLabel?: string;
  delay?: number;
}
export function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  trendLabel,
  delay = 0
}: StatsCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.4,
        delay
      }}
      className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-3xl font-semibold text-slate-900 mt-2">{value}</p>
        </div>
        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
          <Icon size={24} />
        </div>
      </div>

      {trend !== undefined &&
      <div className="mt-4 flex items-center text-sm">
          <span
          className={`flex items-center font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          
            {trend >= 0 ?
          <TrendingUp size={16} className="mr-1" /> :

          <TrendingDown size={16} className="mr-1" />
          }
            {Math.abs(trend)}%
          </span>
          <span className="text-slate-500 ml-2">
            {trendLabel || 'vs last month'}
          </span>
        </div>
      }
    </motion.div>);

}