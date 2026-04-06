import { useMemo } from 'react';
import useStore from '../store/useStore';
import { getYearMonth, getLastNMonths, percentChange } from '../utils/formatters';

/**
 * Computes smart financial insights from transaction data.
 * Returns formatted insight objects with messages, severity, and icons.
 */
const useInsights = () => {
  const transactions = useStore((s) => s.transactions);

  const insights = useMemo(() => {
    const months = getLastNMonths(6);
    const currentMonth = months[months.length - 1];
    const prevMonth = months[months.length - 2];

    // Group transactions by month
    const byMonth = {};
    transactions.forEach((t) => {
      const ym = getYearMonth(t.date);
      if (!byMonth[ym]) byMonth[ym] = { income: 0, expenses: 0, byCategory: {} };
      if (t.type === 'income') {
        byMonth[ym].income += t.amount;
      } else {
        byMonth[ym].expenses += t.amount;
        byMonth[ym].byCategory[t.category] =
          (byMonth[ym].byCategory[t.category] || 0) + t.amount;
      }
    });

    const results = [];
    const curr = byMonth[currentMonth] || { income: 0, expenses: 0, byCategory: {} };
    const prev = byMonth[prevMonth] || { income: 0, expenses: 0, byCategory: {} };

    // ── 1. Overall spend comparison ──
    if (prev.expenses > 0) {
      const change = percentChange(curr.expenses, prev.expenses);
      const absChange = Math.abs(change).toFixed(0);
      if (change > 5) {
        results.push({
          id: 'spend-up',
          type: 'warning',
          icon: '📈',
          title: 'Spending Increased',
          message: `Your total expenses are up ${absChange}% compared to last month.`,
          value: `+${absChange}%`,
          color: 'expense',
        });
      } else if (change < -5) {
        results.push({
          id: 'spend-down',
          type: 'success',
          icon: '📉',
          title: 'Great Savings!',
          message: `You reduced your expenses by ${absChange}% compared to last month.`,
          value: `-${absChange}%`,
          color: 'income',
        });
      } else {
        results.push({
          id: 'spend-stable',
          type: 'info',
          icon: '📊',
          title: 'Stable Spending',
          message: `Your spending is consistent with last month (${absChange}% change).`,
          value: `${change >= 0 ? '+' : ''}${absChange}%`,
          color: 'brand',
        });
      }
    }

    // ── 2. Highest spending category this month ──
    const currCategories = curr.byCategory;
    const topCategory = Object.entries(currCategories).sort(([, a], [, b]) => b - a)[0];
    if (topCategory) {
      const [catName, amount] = topCategory;
      const prevAmount = prev.byCategory[catName] || 0;
      if (prevAmount > 0) {
        const change = percentChange(amount, prevAmount);
        const absChange = Math.abs(change).toFixed(0);
        results.push({
          id: 'top-category',
          type: change > 0 ? 'warning' : 'success',
          icon: '🏷️',
          title: `Top Expense: ${catName}`,
          message: change > 0
            ? `You spent ${absChange}% more on ${catName} this month compared to last month.`
            : `You spent ${absChange}% less on ${catName} this month compared to last month.`,
          value: change > 0 ? `+${absChange}%` : `-${absChange}%`,
          color: change > 0 ? 'expense' : 'income',
        });
      } else {
        results.push({
          id: 'top-category',
          type: 'info',
          icon: '🏷️',
          title: `Top Expense: ${catName}`,
          message: `${catName} is your biggest expense this month.`,
          value: `$${amount.toFixed(0)}`,
          color: 'brand',
        });
      }
    }

    // ── 3. Savings rate ──
    if (curr.income > 0) {
      const savingsRate = ((curr.income - curr.expenses) / curr.income) * 100;
      results.push({
        id: 'savings-rate',
        type: savingsRate >= 20 ? 'success' : savingsRate >= 10 ? 'info' : 'warning',
        icon: savingsRate >= 20 ? '💰' : savingsRate >= 10 ? '🪙' : '⚠️',
        title: 'Monthly Savings Rate',
        message: savingsRate >= 20
          ? `Excellent! You saved ${savingsRate.toFixed(0)}% of your income this month.`
          : savingsRate >= 10
          ? `You saved ${savingsRate.toFixed(0)}% of income. Consider targeting 20%+.`
          : `Low savings rate: ${savingsRate.toFixed(0)}%. Try to cut non-essential expenses.`,
        value: `${savingsRate.toFixed(0)}%`,
        color: savingsRate >= 20 ? 'income' : savingsRate >= 10 ? 'brand' : 'expense',
      });
    }

    // ── 4. Category that jumped the most vs last month ──
    let maxJump = { category: null, change: 0 };
    Object.entries(currCategories).forEach(([cat, currAmt]) => {
      const prevAmt = prev.byCategory[cat] || 0;
      if (prevAmt > 0) {
        const change = percentChange(currAmt, prevAmt);
        if (change > maxJump.change && change > 10) {
          maxJump = { category: cat, change, currAmt, prevAmt };
        }
      }
    });
    if (maxJump.category && maxJump.change > 10) {
      results.push({
        id: 'category-jump',
        type: 'warning',
        icon: '🚨',
        title: 'Category Spike',
        message: `${maxJump.category} spending jumped ${maxJump.change.toFixed(0)}% vs last month. Review your budget.`,
        value: `+${maxJump.change.toFixed(0)}%`,
        color: 'expense',
      });
    }

    // ── 5. Income stability ──
    if (prev.income > 0) {
      const change = percentChange(curr.income, prev.income);
      if (change > 15) {
        results.push({
          id: 'income-up',
          type: 'success',
          icon: '🎉',
          title: 'Income Boost',
          message: `Your income is ${change.toFixed(0)}% higher this month. Great momentum!`,
          value: `+${change.toFixed(0)}%`,
          color: 'income',
        });
      } else if (change < -15) {
        results.push({
          id: 'income-down',
          type: 'warning',
          icon: '💡',
          title: 'Income Dip',
          message: `Income dropped ${Math.abs(change).toFixed(0)}% this month. Consider diversifying income sources.`,
          value: `${change.toFixed(0)}%`,
          color: 'expense',
        });
      }
    }

    // ── 6. Months of runway ──
    const totals = transactions.reduce(
      (acc, t) => {
        if (t.type === 'income') acc.income += t.amount;
        else acc.expenses += t.amount;
        return acc;
      },
      { income: 0, expenses: 0 }
    );
    const balance = totals.income - totals.expenses;
    const avgMonthlyExpense = totals.expenses / months.length;
    if (avgMonthlyExpense > 0 && balance > 0) {
      const runway = (balance / avgMonthlyExpense).toFixed(1);
      results.push({
        id: 'runway',
        type: 'info',
        icon: '🛡️',
        title: 'Financial Runway',
        message: `At your current burn rate, your savings cover approximately ${runway} months of expenses.`,
        value: `${runway}mo`,
        color: 'brand',
      });
    }

    return results;
  }, [transactions]);

  return insights;
};

export default useInsights;
