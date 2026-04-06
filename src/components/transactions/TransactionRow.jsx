import React, { useState } from 'react';
import { formatDate, formatCurrency } from '../../utils/formatters';
import Badge from '../ui/Badge';
import { Pencil, Trash2 } from 'lucide-react';
import useStore from '../../store/useStore';

const TransactionRow = ({ transaction, onEdit, isAdmin, animDelay = 0 }) => {
  const { deleteTransaction } = useStore();
  const [confirming, setConfirming] = useState(false);

  const handleDelete = () => {
    if (confirming) {
      deleteTransaction(transaction.id);
    } else {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 2500);
    }
  };

  const isIncome = transaction.type === 'income';

  return (
    <tr
      className="table-row group animate-fade-in"
      style={{ animationDelay: `${animDelay}ms` }}
    >
      {/* Date */}
      <td className="px-5 py-4 whitespace-nowrap">
        <span className="text-[13px] text-slate-500 dark:text-slate-400 tabular-nums">
          {formatDate(transaction.date)}
        </span>
      </td>

      {/* Description + Category */}
      <td className="px-5 py-4">
        <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[220px]">
          {transaction.description}
        </p>
        <div className="mt-1.5">
          <Badge category={transaction.category} />
        </div>
      </td>

      {/* Type */}
      <td className="px-5 py-4 whitespace-nowrap hidden sm:table-cell">
        <Badge type={transaction.type} />
      </td>

      {/* Amount */}
      <td className="px-5 py-4 whitespace-nowrap text-right">
        <span className={`text-[14px] font-bold tabular-nums tracking-tight ${
          isIncome
            ? 'text-emerald-600 dark:text-emerald-400'
            : 'text-red-600 dark:text-red-400'
        }`}>
          {isIncome ? '+' : '−'}{formatCurrency(transaction.amount)}
        </span>
      </td>

      {/* Admin Actions */}
      {isAdmin && (
        <td className="px-4 py-4 whitespace-nowrap text-right">
          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all duration-150">
            <button
              onClick={() => onEdit(transaction)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors duration-100"
              aria-label={`Edit ${transaction.description}`}
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleDelete}
              className={`p-1.5 rounded-lg transition-colors duration-100 ${
                confirming
                  ? 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30'
                  : 'text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30'
              }`}
              aria-label={confirming ? 'Confirm delete' : `Delete ${transaction.description}`}
              title={confirming ? 'Click again to confirm delete' : 'Delete'}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </td>
      )}
    </tr>
  );
};

export default TransactionRow;
