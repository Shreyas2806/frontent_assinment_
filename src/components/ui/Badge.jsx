import React from 'react';
import { categoryColors } from '../../data/mockData';

/**
 * Badge variants: income, expense, category
 */
const Badge = ({ type, category, label }) => {
  if (type === 'income') {
    return (
      <span className="badge-income">
        <span className="w-1.5 h-1.5 rounded-full bg-income-500" />
        Income
      </span>
    );
  }

  if (type === 'expense') {
    return (
      <span className="badge-expense">
        <span className="w-1.5 h-1.5 rounded-full bg-expense-500" />
        Expense
      </span>
    );
  }

  if (category) {
    const color = categoryColors[category] || '#64748b';
    return (
      <span
        className="badge text-[11px] font-semibold"
        style={{
          backgroundColor: color + '18',
          color: color,
        }}
      >
        {label || category}
      </span>
    );
  }

  return null;
};

export default Badge;
