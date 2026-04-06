import React, { useMemo, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Sector,
} from 'recharts';
import { categoryColors } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value, percentage } = payload[0].payload;
    return (
      <div className="bg-white dark:bg-surface-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 p-4">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{name}</p>
        <p className="text-base font-bold text-slate-800 dark:text-slate-100 mt-1">
          {formatCurrency(value)}
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{percentage}% of expenses</p>
      </div>
    );
  }
  return null;
};

// Active sector render for hover effect
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <Sector
      cx={cx}
      cy={cy}
      innerRadius={innerRadius - 4}
      outerRadius={outerRadius + 6}
      startAngle={startAngle}
      endAngle={endAngle}
      fill={fill}
      opacity={1}
    />
  );
};

const CategoryPieChart = ({ transactions }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const data = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const total = expenses.reduce((s, t) => s + t.amount, 0);
    const byCategory = {};
    expenses.forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    return Object.entries(byCategory)
      .map(([name, value]) => ({
        name,
        value,
        color: categoryColors[name] || '#64748b',
        percentage: total > 0 ? ((value / total) * 100).toFixed(1) : '0',
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8); // Top 8 categories
  }, [transactions]);

  return (
    <div className="card p-6">
      <div className="mb-6">
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          Category Breakdown
        </h2>
        <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
          Expense distribution by category
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Pie Chart */}
        <div className="w-full sm:w-48 h-48 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={88}
                paddingAngle={2}
                dataKey="value"
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                    opacity={activeIndex === null || activeIndex === index ? 1 : 0.5}
                    style={{ cursor: 'pointer', transition: 'opacity 0.2s' }}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex-1 w-full space-y-2">
          {data.map((entry, index) => (
            <div
              key={entry.name}
              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                activeIndex === index ? 'bg-slate-50 dark:bg-surface-800' : ''
              }`}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-slate-600 dark:text-slate-300 flex-1 truncate">
                {entry.name}
              </span>
              <div className="text-right flex-shrink-0">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {entry.percentage}%
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500 block">
                  {formatCurrency(entry.value, true)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPieChart;
