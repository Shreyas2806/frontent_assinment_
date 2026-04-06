import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

/** Animated number counter */
const useCounter = (target, duration = 1000) => {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return value;
};

const cardMetadata = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    bgClass: 'card-bg-balance',
    iconBg: 'bg-blue-100 dark:bg-blue-950/50',
    iconColor: 'text-blue-600 dark:text-blue-400',
    valueColor: 'text-blue-700 dark:text-blue-300',
    accentColor: 'bg-blue-500',
    description: 'Net worth across all time',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    bgClass: 'card-bg-income',
    iconBg: 'bg-emerald-100 dark:bg-emerald-950/50',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    valueColor: 'text-emerald-700 dark:text-emerald-300',
    accentColor: 'bg-emerald-500',
    description: (count) => `From ${count} income transactions`,
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    bgClass: 'card-bg-expense',
    iconBg: 'bg-red-100 dark:bg-red-950/50',
    iconColor: 'text-red-500 dark:text-red-400',
    valueColor: 'text-red-600 dark:text-red-400',
    accentColor: 'bg-red-500',
    description: (count) => `Across ${count} expense transactions`,
  },
];

const SummaryCard = ({ meta, value, count, delay = 0 }) => {
  const [visible, setVisible] = useState(false);
  const animated = useCounter(value, 900);
  const { label, icon: Icon, bgClass, iconBg, iconColor, valueColor, accentColor, description } = meta;

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const descText = typeof description === 'function' ? description(count) : description;

  return (
    <div
      className={`summary-card ${bgClass} transition-all duration-500 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Top accent bar */}
      <div className={`h-0.5 w-12 rounded-full ${accentColor} mb-5 opacity-60`} />

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          {label}
        </p>
        <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-4.5 h-4.5 ${iconColor}`} size={18} />
        </div>
      </div>

      {/* Value */}
      <div className={`text-2xl sm:text-[28px] font-bold tabular-nums tracking-tight ${valueColor} mb-1.5`}>
        {formatCurrency(animated)}
      </div>

      {/* Description */}
      <p className="text-xs text-slate-400 dark:text-slate-500 leading-snug">
        {descText}
      </p>
    </div>
  );
};

const SummaryCards = ({ totals, transactions }) => {
  const incomeCount = transactions.filter((t) => t.type === 'income').length;
  const expenseCount = transactions.filter((t) => t.type === 'expense').length;

  const counts = { balance: transactions.length, income: incomeCount, expenses: expenseCount };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cardMetadata.map((meta, i) => (
        <SummaryCard
          key={meta.key}
          meta={meta}
          value={totals[meta.key]}
          count={counts[meta.key]}
          delay={i * 80}
        />
      ))}
    </div>
  );
};

export default SummaryCards;
