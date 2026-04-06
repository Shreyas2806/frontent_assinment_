import React from 'react';
import { Search, Filter, SlidersHorizontal, Tag, X } from 'lucide-react';
import useStore from '../../store/useStore';
import { allCategories } from '../../data/mockData';

const FilterBar = () => {
  const { filters, setFilter, resetFilters } = useStore();
  const hasActiveFilters =
    filters.search || filters.type !== 'all' || (filters.category && filters.category !== 'all');

  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-3 p-4 bg-white dark:bg-surface-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
      {/* Search */}
      <div className="relative flex-1 min-w-[180px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search description or category…"
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
          className="input pl-9"
          id="transaction-search"
          aria-label="Search transactions"
        />
        {filters.search && (
          <button
            onClick={() => setFilter('search', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Type Filter */}
      <div className="relative">
        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <select
          value={filters.type}
          onChange={(e) => setFilter('type', e.target.value)}
          className="select pl-9 pr-8 w-full sm:w-36"
          id="type-filter"
          aria-label="Filter by type"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Category Filter */}
      <div className="relative">
        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <select
          value={filters.category || 'all'}
          onChange={(e) => setFilter('category', e.target.value)}
          className="select pl-9 pr-8 w-full sm:w-44"
          id="category-filter"
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {allCategories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div className="relative">
        <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <select
          value={`${filters.sortBy}-${filters.sortDir}`}
          onChange={(e) => {
            const [by, dir] = e.target.value.split('-');
            setFilter('sortBy', by);
            setFilter('sortDir', dir);
          }}
          className="select pl-9 pr-8 w-full sm:w-44"
          id="sort-select"
          aria-label="Sort transactions"
        >
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="amount-desc">Amount (High→Low)</option>
          <option value="amount-asc">Amount (Low→High)</option>
        </select>
      </div>

      {/* Reset */}
      {hasActiveFilters && (
        <button
          onClick={resetFilters}
          className="btn-ghost text-sm px-3 whitespace-nowrap"
          aria-label="Reset all filters"
          id="reset-filters-btn"
        >
          <X className="w-4 h-4" />
          Reset
        </button>
      )}
    </div>
  );
};

export default FilterBar;
