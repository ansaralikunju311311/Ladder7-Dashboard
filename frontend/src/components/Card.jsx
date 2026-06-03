import React from 'react';

const Card = ({ title, value, icon: Icon, description, trend, trendType = 'up', color = 'primary' }) => {
  const colorMap = {
    primary: {
      bg: 'bg-primary-50 dark:bg-primary-950/20',
      text: 'text-primary-600 dark:text-primary-400',
      border: 'border-primary-100 dark:border-primary-900/50',
    },
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/20',
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-100 dark:border-emerald-900/50',
    },
    danger: {
      bg: 'bg-rose-50 dark:bg-rose-950/20',
      text: 'text-rose-600 dark:text-rose-400',
      border: 'border-rose-100 dark:border-rose-900/50',
    },
    warning: {
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-100 dark:border-amber-900/50',
    },
  };

  const currentColor = colorMap[color] || colorMap.primary;

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 transition-all duration-200 hover:shadow-lg dark:hover:shadow-slate-950/50 hover:-translate-y-0.5`}>
      <div className="flex justify-between items-start">
        <div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</span>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2 leading-none">
            {value !== undefined ? value : '0'}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${currentColor.bg} ${currentColor.text}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      {description && (
        <div className="mt-4 flex items-center gap-2">
          {trend && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              trendType === 'up' 
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400' 
                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400'
            }`}>
              {trend}
            </span>
          )}
          <span className="text-xs text-slate-500 dark:text-slate-400">{description}</span>
        </div>
      )}
    </div>
  );
};

export default Card;
