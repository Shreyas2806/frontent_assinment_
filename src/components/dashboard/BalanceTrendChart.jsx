import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Line,
} from 'recharts';
import { getLastNMonths, getYearMonth, formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-card-lg border border-slate-100 dark:border-slate-700/60 p-4 min-w-[160px]">
      <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
        {label}
      </p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 mb-1.5 last:mb-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
            <span className="text-xs text-slate-500 dark:text-slate-400 capitalize">{entry.name}</span>
          </div>
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200 tabular-nums">
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

const BalanceTrendChart = ({ transactions }) => {
  const months = getLastNMonths(6);

  const data = useMemo(() => {
    return months.map((ym) => {
      const monthTx = transactions.filter((t) => getYearMonth(t.date) === ym);
      const income   = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expenses = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const [year, month] = ym.split('-');
      const d = new Date(+year, +month - 1, 1);
      const label = d.toLocaleDateString('en-US', { month: 'short' }) + " '" + String(year).slice(2);
      return { month: label, income, expenses, balance: income - expenses };
    });
  }, [transactions]);

  const fmt = (v) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`;

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-slate-100">Balance Trend</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Income vs Expenses · Last 6 months</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500">
          {[
            { color: '#22c55e', label: 'Income' },
            { color: '#f43f5e', label: 'Expenses' },
            { color: '#3b82f6', label: 'Balance', dashed: true },
          ].map(({ color, label, dashed }) => (
            <div key={label} className="flex items-center gap-1.5">
              {dashed
                ? <div style={{ background: `repeating-linear-gradient(90deg,${color} 0,${color} 4px,transparent 4px,transparent 7px)` }} className="w-6 h-0.5 rounded" />
                : <div className="w-3 h-0.5 rounded" style={{ backgroundColor: color }} />
              }
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
          <defs>
            {[
              { id: 'incomeGrad', color: '#22c55e' },
              { id: 'expenseGrad', color: '#f43f5e' },
              { id: 'balanceGrad', color: '#3b82f6' },
            ].map(({ id, color }) => (
              <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.12} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-100 dark:text-slate-800" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'currentColor', className: 'text-slate-400 dark:text-slate-600' }} axisLine={false} tickLine={false} dy={6} />
          <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: 'currentColor', className: 'text-slate-400 dark:text-slate-600' }} axisLine={false} tickLine={false} width={44} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="income"   name="income"   stroke="#22c55e" strokeWidth={2} fill="url(#incomeGrad)"  dot={false} activeDot={{ r: 5, strokeWidth: 0, fill: '#22c55e' }} />
          <Area type="monotone" dataKey="expenses" name="expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#expenseGrad)" dot={false} activeDot={{ r: 5, strokeWidth: 0, fill: '#f43f5e' }} />
          <Area type="monotone" dataKey="balance"  name="balance"  stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 4" fill="url(#balanceGrad)" dot={{ r: 3, fill: '#3b82f6', strokeWidth: 0 }} activeDot={{ r: 5, strokeWidth: 0, fill: '#3b82f6' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BalanceTrendChart;
