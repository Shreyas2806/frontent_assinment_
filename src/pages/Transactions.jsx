import React, { useState, useRef, useEffect } from 'react';
import useStore from '../store/useStore';
import FilterBar from '../components/transactions/FilterBar';
import TransactionRow from '../components/transactions/TransactionRow';
import AddTransactionModal from '../components/transactions/AddTransactionModal';
import EmptyState from '../components/ui/EmptyState';
import { TableRowSkeleton } from '../components/ui/Skeleton';
import { exportCSV, exportJSON } from '../utils/exportData';
import {
  ArrowLeftRight,
  Plus,
  Download,
  FileText,
  FileJson,
  ChevronDown,
  Search,
} from 'lucide-react';

/* ── Export Dropdown ── */
const ExportDropdown = ({ transactions }) => {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleCSV = () => {
    exportCSV(transactions);
    setOpen(false);
    showToast('CSV downloaded!');
  };

  const handleJSON = () => {
    exportJSON(transactions);
    setOpen(false);
    showToast('JSON downloaded!');
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="btn-secondary gap-1.5"
        id="export-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={transactions.length === 0}
        title={transactions.length === 0 ? 'No transactions to export' : 'Export transactions'}
      >
        <Download className="w-4 h-4" />
        Export
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-card-lg border border-slate-100 dark:border-slate-700/60 overflow-hidden z-50 animate-scale-in"
          role="menu"
        >
          <button
            onClick={handleCSV}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-100"
            role="menuitem"
            id="export-csv-btn"
          >
            <FileText className="w-4 h-4 text-emerald-500" />
            <div className="text-left">
              <p className="font-medium">Export as CSV</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Spreadsheet format</p>
            </div>
          </button>
          <div className="border-t border-slate-100 dark:border-slate-700/50" />
          <button
            onClick={handleJSON}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-100"
            role="menuitem"
            id="export-json-btn"
          >
            <FileJson className="w-4 h-4 text-blue-500" />
            <div className="text-left">
              <p className="font-medium">Export as JSON</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Developer format</p>
            </div>
          </button>
        </div>
      )}

      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium animate-slide-up">
          <Download className="w-4 h-4" />
          {toast}
        </div>
      )}
    </div>
  );
};

/* ── Main Transactions Page ── */
const Transactions = () => {
  const { getFilteredTransactions, transactions, filters, role } = useStore();
  const filtered = getFilteredTransactions();
  const isAdmin = role === 'admin';

  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [isLoading] = useState(false);

  const hasFiltersActive =
    filters.search ||
    filters.type !== 'all' ||
    (filters.category && filters.category !== 'all');

  const handleEdit = (transaction) => {
    setEditData(transaction);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditData(null);
  };

  return (
    <div className="space-y-5 animate-fade-in page-enter">

      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Transactions</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {filtered.length} of {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
            {hasFiltersActive ? ' (filtered)' : ''}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <ExportDropdown transactions={filtered} />
          {isAdmin && (
            <button
              onClick={handleAdd}
              className="btn-primary"
              id="add-transaction-btn"
            >
              <Plus className="w-4 h-4" />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* ── Filter Bar ── */}
      <FilterBar />

      {/* ── Transaction Table ── */}
      <div className="card overflow-hidden">
        {isLoading ? (
          <table className="w-full">
            <tbody><TableRowSkeleton rows={6} /></tbody>
          </table>
        ) : filtered.length === 0 ? (
          /* Distinguish no-data vs no-search-results */
          transactions.length === 0 ? (
            <EmptyState
              icon={ArrowLeftRight}
              title="No transactions yet"
              message={
                isAdmin
                  ? "Start by adding your first income or expense transaction."
                  : "No transactions have been recorded yet."
              }
              action={
                isAdmin ? (
                  <button onClick={handleAdd} className="btn-primary" id="first-tx-btn">
                    <Plus className="w-4 h-4" />
                    Add Your First Transaction
                  </button>
                ) : null
              }
            />
          ) : (
            <EmptyState
              icon={Search}
              title="No matching transactions"
              message="Try adjusting your filters or search query to find what you're looking for."
              action={
                <button
                  onClick={() => useStore.getState().resetFilters()}
                  className="btn-secondary"
                  id="clear-filters-btn"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  Clear Filters
                </button>
              }
            />
          )
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/30">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider hidden sm:table-cell">
                    Type
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Amount
                  </th>
                  {isAdmin && (
                    <th className="px-5 py-3.5 text-right text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {filtered.map((transaction, i) => (
                  <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                    onEdit={handleEdit}
                    isAdmin={isAdmin}
                    animDelay={Math.min(i * 30, 300)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Add/Edit Modal ── */}
      <AddTransactionModal
        isOpen={modalOpen}
        onClose={handleClose}
        editData={editData}
      />
    </div>
  );
};

export default Transactions;
