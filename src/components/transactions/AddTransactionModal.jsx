import React, { useState, useEffect } from 'react';
import useStore from '../../store/useStore';
import { incomeCategories, expenseCategories } from '../../data/mockData';
import { X, Check } from 'lucide-react';

const INITIAL_FORM = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'Food & Dining',
  date: new Date().toISOString().split('T')[0],
};

const AddTransactionModal = ({ isOpen, onClose, editData = null }) => {
  const { addTransaction, editTransaction } = useStore();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  // Sync form when editData changes or modal opens
  useEffect(() => {
    if (editData) {
      setForm({ ...editData, amount: String(editData.amount) });
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [editData, isOpen]);

  // Prevent scroll on body
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = form.type === 'income' ? incomeCategories : expenseCategories;

  const handleChange = (field, value) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'type') {
        updated.category = value === 'income' ? incomeCategories[0] : expenseCategories[0];
      }
      return updated;
    });
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      errs.amount = 'Enter a valid amount';
    }
    if (!form.date) errs.date = 'Required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (editData) {
      editTransaction(editData.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
    >
      {/* Modal panel */}
      <div
        className="w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
        style={{
          backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#ffffff',
          border: '1px solid',
          borderColor: document.documentElement.classList.contains('dark') ? 'rgb(51 65 85)' : 'rgb(226 232 240)',
          animation: 'slideUp 0.3s cubic-bezier(0.16,1,0.3,1) both',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{
            borderBottom: '1px solid',
            borderColor: document.documentElement.classList.contains('dark') ? 'rgb(30 41 59)' : 'rgb(241 245 249)',
          }}
        >
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              {editData ? 'Edit Transaction' : 'Add Transaction'}
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              {editData ? 'Update your transaction details' : 'Record a new income or expense'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5" noValidate>

          {/* Type Toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
              Transaction Type
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {['expense', 'income'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleChange('type', t)}
                  className={`py-2.5 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                    form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'bg-rose-500 text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                  id={`type-${t}-btn`}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="tx-desc" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Description <span className="text-rose-500">*</span>
            </label>
            <input
              id="tx-desc"
              type="text"
              placeholder="e.g. Grocery shopping"
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-all focus:ring-2 ${
                errors.description
                  ? 'border-rose-400 focus:ring-rose-500/20'
                  : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 focus:ring-blue-500/20'
              }`}
            />
            {errors.description && (
              <p className="text-xs text-rose-500 mt-1">{errors.description}</p>
            )}
          </div>

          {/* Amount + Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="tx-amount" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Amount (USD) <span className="text-rose-500">*</span>
              </label>
              <input
                id="tx-amount"
                type="number"
                inputMode="decimal"
                placeholder="0.00"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-all focus:ring-2 ${
                  errors.amount
                    ? 'border-rose-400 focus:ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 focus:ring-blue-500/20'
                }`}
              />
              {errors.amount && (
                <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>
              )}
            </div>
            <div>
              <label htmlFor="tx-date" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Date <span className="text-rose-500">*</span>
              </label>
              <input
                id="tx-date"
                type="date"
                value={form.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none transition-all focus:ring-2 ${
                  errors.date
                    ? 'border-rose-400 focus:ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 focus:ring-blue-500/20'
                }`}
              />
              {errors.date && (
                <p className="text-xs text-rose-500 mt-1">{errors.date}</p>
              )}
            </div>
          </div>

          {/* Category */}
          <div>
            <label htmlFor="tx-category" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Category
            </label>
            <select
              id="tx-category"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none transition-all focus:ring-2 focus:border-blue-400 focus:ring-blue-500/20 cursor-pointer appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                paddingRight: '36px',
              }}
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`flex-1 py-2.5 px-4 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-95 ${
                form.type === 'income'
                  ? 'bg-emerald-500 hover:bg-emerald-600'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
              id="tx-submit-btn"
            >
              <Check className="w-4 h-4" />
              {editData ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
