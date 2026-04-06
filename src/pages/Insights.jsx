import React, { useMemo } from 'react';
import useInsights from '../hooks/useInsights';
import { Lightbulb, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import EmptyState from '../components/ui/EmptyState';
import useStore from '../store/useStore';
import { getLastNMonths, getYearMonth, formatCurrency } from '../utils/formatters';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

/* ── Color config per insight severity ── */
const insightColors = {
  success: {
    bg:        'bg-income-50 dark:bg-income-500/10',
    border:    'border-income-200 dark:border-income-500/20',
    valueBg:   'bg-income-100 dark:bg-income-500/20',
    valueText: 'text-income-700 dark:text-income-400',
    title:     'text-income-800 dark:text-income-300',
    iconBg:    'bg-income-100 dark:bg-income-900/30',
  },
  warning: {
    bg:        'bg-amber-50 dark:bg-amber-500/10',
    border:    'border-amber-200 dark:border-amber-500/20',
    valueBg:   'bg-amber-100 dark:bg-amber-500/20',
    valueText: 'text-amber-700 dark:text-amber-400',
    title:     'text-amber-800 dark:text-amber-300',
    iconBg:    'bg-amber-100 dark:bg-amber-900/30',
  },
  info: {
    bg:        'bg-brand-50 dark:bg-brand-500/10',
    border:    'border-brand-200 dark:border-brand-500/20',
    valueBg:   'bg-brand-100 dark:bg-brand-500/20',
    valueText: 'text-brand-700 dark:text-brand-400',
    title:     'text-brand-800 dark:text-brand-300',
    iconBg:    'bg-brand-100 dark:bg-brand-900/30',
  },
};

/* Trend arrow icon */
const TrendArrow = ({ value, className = '' }) => {
  if (!value) return null;
  const isUp = value.startsWith('+');
  const isDown = value.startsWith('-');
  if (isUp) return <TrendingUp className={`w-3.5 h-3.5 ${className}`} />;
  if (isDown) return <TrendingDown className={`w-3.5 h-3.5 ${className}`} />;
  return <Minus className={`w-3.5 h-3.5 ${className}`} />;
};

/* ── Insight Card ── */
const InsightCard = ({ insight, delay = 0 }) => {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const colors = insightColors[insight.type] || insightColors.info;

  return (
    <div
      className={`card border ${colors.bg} ${colors.border} p-5 card-hover transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Emoji icon */}
        <div className={`w-10 h-10 rounded-xl ${colors.iconBg} flex items-center justify-center text-xl flex-shrink-0`}>
          {insight.icon}
        </div>

        <div className="flex-1 min-w-0">
          {/* Title row + value badge */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className={`text-sm font-semibold ${colors.title}`}>
              {insight.title}
            </h3>
            <span className={`flex items-center gap-1 text-sm font-bold px-2.5 py-1 rounded-lg ${colors.valueBg} ${colors.valueText} flex-shrink-0`}>
              <TrendArrow value={insight.value} className={colors.valueText} />
              {insight.value}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {insight.message}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ── Monthly Comparison Bar Chart ── */
const MonthlyBarChart = ({ transactions }) => {
  const months = getLastNMonths(6);

  const data = useMemo(() => {
    return months.map((ym) => {
      const monthTx = transactions.filter((t) => getYearMonth(t.date) === ym);
      const income   = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expenses = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const [year, month] = ym.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1, 1);
      const label = date.toLocaleDateString('en-US', { month: 'short' }) + " '" + String(year).slice(2);
      return { month: label, Income: income, Expenses: expenses };
    });
  }, [transactions]);

  const formatYAxis = (v) => (v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-card-lg border border-slate-100 dark:border-slate-700 p-3 min-w-[140px]">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">{label}</p>
          {payload.map((p) => (
            <div key={p.name} className="flex items-center justify-between gap-4 mb-1 last:mb-0">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.fill }} />
                <span className="text-xs text-slate-500 dark:text-slate-400">{p.name}</span>
              </div>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {formatCurrency(p.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          Monthly Comparison
        </h2>
        <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
          Income vs Expenses — last 6 months
        </p>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} barCategoryGap="35%" barGap={4} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="currentColor"
            className="text-slate-100 dark:text-slate-800"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tickFormatter={formatYAxis}
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(val) => (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{val}</span>
            )}
          />
          <Bar dataKey="Income"   fill="#22c55e" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

/* ── Quick Stats Card ── */
const QuickStats = ({ transactions }) => {
  const stats = [
    {
      label: 'Avg Monthly Income',
      value: formatCurrency(
        transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0) / 6
      ),
      color: 'text-income-600 dark:text-income-400',
      bg: 'bg-income-50 dark:bg-income-900/20',
    },
    {
      label: 'Avg Monthly Spend',
      value: formatCurrency(
        transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0) / 6
      ),
      color: 'text-expense-600 dark:text-expense-400',
      bg: 'bg-expense-50 dark:bg-expense-900/20',
    },
    {
      label: 'Total Transactions',
      value: transactions.length,
      color: 'text-brand-600 dark:text-brand-400',
      bg: 'bg-brand-50 dark:bg-brand-900/20',
    },
    {
      label: 'Unique Categories',
      value: new Set(transactions.map((t) => t.category)).size,
      color: 'text-slate-700 dark:text-slate-200',
      bg: 'bg-slate-50 dark:bg-slate-800/50',
    },
  ];

  return (
    <div className="card p-6">
      <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-4">
        Quick Stats
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`p-4 rounded-xl ${stat.bg} hover:scale-[1.02] transition-transform duration-200`}
          >
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1.5 leading-tight">
              {stat.label}
            </p>
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Insights Page ── */
const Insights = () => {
  const insights = useInsights();
  const transactions = useStore((s) => s.transactions);

  return (
    <div className="space-y-6 animate-fade-in page-enter">

      {/* H1 for accessibility */}
      <h1 className="sr-only">Financial Insights</h1>

      {/* ── Smart Insights Grid ── */}
      <div>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center shadow-sm">
            <Lightbulb className="w-4.5 h-4.5 text-brand-600 dark:text-brand-400" size={18} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
              Smart Insights
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Based on your last 6 months of transactions
            </p>
          </div>
        </div>

        {insights.length === 0 ? (
          <EmptyState
            icon={Lightbulb}
            title="Not enough data yet"
            message="Add more transactions across multiple months to generate meaningful financial insights."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight, i) => (
              <InsightCard
                key={insight.id}
                insight={insight}
                delay={i * 80}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Monthly Bar Chart ── */}
      <MonthlyBarChart transactions={transactions} />

      {/* ── Quick Stats ── */}
      <QuickStats transactions={transactions} />
    </div>
  );
};

export default Insights;
