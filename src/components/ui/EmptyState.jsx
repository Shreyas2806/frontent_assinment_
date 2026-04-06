import React from 'react';
import { ArrowLeftRight } from 'lucide-react';

const EmptyState = ({
  icon: Icon = ArrowLeftRight,
  title = 'No data yet',
  message = 'Nothing to show here.',
  action,
}) => (
  <div className="flex flex-col items-center justify-center py-20 px-6 text-center animate-fade-in">
    {/* Animated icon */}
    <div className="relative mb-6">
      <div className="w-20 h-20 rounded-3xl bg-slate-100 dark:bg-surface-800 flex items-center justify-center">
        <Icon className="w-9 h-9 text-slate-300 dark:text-slate-600" />
      </div>
      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
        <span className="text-xs">✨</span>
      </div>
    </div>

    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2">
      {title}
    </h3>
    <p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs leading-relaxed mb-6">
      {message}
    </p>

    {action && action}
  </div>
);

export default EmptyState;
