import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';

/**
 * Zustand store with localStorage persistence.
 * Manages: transactions, filters, active page, role, and dark mode.
 */
const useStore = create(
  persist(
    (set, get) => ({
      // ===== State =====
      transactions: mockTransactions,
      filters: {
        search: '',
        type: 'all',       // 'all' | 'income' | 'expense'
        category: 'all',   // 'all' | specific category name
        sortBy: 'date',    // 'date' | 'amount'
        sortDir: 'desc',   // 'asc' | 'desc'
      },
      activePage: 'dashboard',  // 'dashboard' | 'transactions' | 'insights'
      role: 'admin',            // 'admin' | 'viewer'
      darkMode: false,
      isLoading: false,

      // ===== Actions =====

      // Transactions
      addTransaction: (transaction) => {
        const newTransaction = {
          ...transaction,
          id: Date.now().toString(),
          date: transaction.date || new Date().toISOString().split('T')[0],
        };
        set((state) => ({
          transactions: [newTransaction, ...state.transactions],
        }));
      },

      editTransaction: (id, updates) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },

      // Filters
      setFilter: (key, value) => {
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        }));
      },

      resetFilters: () =>
        set({
          filters: {
            search: '',
            type: 'all',
            category: 'all',
            sortBy: 'date',
            sortDir: 'desc',
          },
        }),

      // Navigation
      setActivePage: (page) => set({ activePage: page }),

      // Role
      setRole: (role) => set({ role }),

      // Dark Mode
      toggleDarkMode: () => {
        const newMode = !get().darkMode;
        set({ darkMode: newMode });
        // Apply/remove 'dark' class on <html>
        if (newMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      // Initialize dark mode from persisted state
      initDarkMode: () => {
        const { darkMode } = get();
        if (darkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      // Computed helpers (not persisted but accessible)
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let result = [...transactions];

        // Search by category or description
        if (filters.search) {
          const q = filters.search.toLowerCase();
          result = result.filter(
            (t) =>
              t.category.toLowerCase().includes(q) ||
              t.description.toLowerCase().includes(q)
          );
        }

        // Filter by type
        if (filters.type !== 'all') {
          result = result.filter((t) => t.type === filters.type);
        }

        // Filter by category
        if (filters.category && filters.category !== 'all') {
          result = result.filter((t) => t.category === filters.category);
        }

        // Sort
        result.sort((a, b) => {
          if (filters.sortBy === 'date') {
            const diff = new Date(b.date) - new Date(a.date);
            return filters.sortDir === 'desc' ? diff : -diff;
          } else {
            const diff = b.amount - a.amount;
            return filters.sortDir === 'desc' ? diff : -diff;
          }
        });

        return result;
      },

      getTotals: () => {
        const { transactions } = get();
        const income = transactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
        const expenses = transactions
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
        return {
          income,
          expenses,
          balance: income - expenses,
        };
      },
    }),
    {
      name: 'finflow-storage', // localStorage key
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
      }),
    }
  )
);

export default useStore;
