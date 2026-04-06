import React from 'react';
import useStore from '../store/useStore';
import SummaryCards from '../components/dashboard/SummaryCards';
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart';
import CategoryPieChart from '../components/dashboard/CategoryPieChart';
import EmptyState from '../components/ui/EmptyState';
import Badge from '../components/ui/Badge';
import { formatCurrency, formatDateShort } from '../utils/formatters';
import { ArrowLeftRight, Plus, ArrowRight } from 'lucide-react';

/* ── Recent Transaction Item ── */
const RecentTransactionItem = ({ transaction }) => {
  const isIncome = transaction.type === 'income';
  return (
    <div className="flex items-center gap-4 py-3.5 border-b border-slate-50 dark:border-slate-800/60 last:border-0 hover:pl-1.5 transition-all duration-200 group">
      {/* Icon */}
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
        isIncome
          ? 'bg-income-50 dark:bg-income-900/30'
          : 'bg-expense-50 dark:bg-expense-900/30'
      }`}>
        {isIncome ? '💰' : '💸'}
      </div>

      {/* Description + category */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
          {transaction.description}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            {formatDateShort(transaction.date)}
          </p>
          <span className="text-slate-200 dark:text-slate-700">·</span>
          <Badge category={transaction.category} />
        </div>
      </div>

      {/* Amount */}
      <span className={`text-sm font-bold tabular-nums flex-shrink-0 ${
        isIncome
          ? 'text-income-600 dark:text-income-400'
          : 'text-expense-600 dark:text-expense-400'
      }`}>
        {isIncome ? '+' : '−'}{formatCurrency(transaction.amount)}
      </span>
    </div>
  );
};

/* ── Dashboard Page ── */
const Dashboard = () => {
  const { transactions, getTotals } = useStore();
  const totals = getTotals();
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  return (
    <div className="space-y-6 animate-fade-in page-enter">

      {/* Page H1 (screen-reader + SEO) */}
      <h1 className="sr-only">Financial Dashboard Overview</h1>

      {/* ── Summary Cards ── */}
      <SummaryCards totals={totals} transactions={transactions} />

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        <div className="xl:col-span-3">
          <BalanceTrendChart transactions={transactions} />
        </div>
        <div className="xl:col-span-2">
          <CategoryPieChart transactions={transactions} />
        </div>
      </div>

      {/* ── Recent Transactions ── */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
              Recent Transactions
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Your latest financial activity
            </p>
          </div>
          <button
            onClick={() => useStore.getState().setActivePage('transactions')}
            className="flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors group"
            id="view-all-transactions-btn"
          >
            View all
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <EmptyState
            icon={ArrowLeftRight}
            title="No transactions yet"
            message="Add your first transaction to start tracking your finances."
            action={
              <button
                onClick={() => useStore.getState().setActivePage('transactions')}
                className="btn-primary"
                id="go-to-transactions-btn"
              >
                <Plus className="w-4 h-4" />
                Add Transaction
              </button>
            }
          />
        ) : (
          <div>
            {recentTransactions.map((t) => (
              <RecentTransactionItem key={t.id} transaction={t} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
