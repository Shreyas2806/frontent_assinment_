import React from 'react';
import { Bell, Shield, Eye, Calendar, Sun, Moon } from 'lucide-react';
import useStore from '../../store/useStore';

const pageInfo = {
  dashboard:    { title: 'Dashboard',    subtitle: 'Track smarter. Spend better.' },
  transactions: { title: 'Transactions', subtitle: 'Track and manage all your transactions' },
  insights:     { title: 'Insights',     subtitle: 'Smart analysis of your spending patterns' },
};

const Header = () => {
  const { activePage, role, darkMode, toggleDarkMode } = useStore();
  const info = pageInfo[activePage] || pageInfo.dashboard;

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80">
      <div className="flex items-center justify-between px-5 sm:px-7 py-3.5">

        {/* Left: Page title + date */}
        <div className="ml-10 lg:ml-0 min-w-0">
          <h1 className="text-[18px] font-bold text-slate-800 dark:text-slate-100 leading-tight truncate">
            {info.title}
          </h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1.5 mt-0.5">
            <Calendar className="w-3 h-3 flex-shrink-0" />
            <span className="hidden sm:inline truncate">{today}</span>
            <span className="sm:hidden">{info.subtitle}</span>
          </p>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Role badge */}
          <div className={`hidden sm:flex items-center gap-1.5 pl-2.5 pr-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
            role === 'admin'
              ? 'bg-brand-50 text-brand-700 border-brand-200/70 dark:bg-brand-950/30 dark:text-brand-400 dark:border-brand-800/50'
              : 'bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700/50'
          }`}>
            {role === 'admin'
              ? <Shield className="w-3 h-3" />
              : <Eye className="w-3 h-3" />
            }
            {role === 'admin' ? 'Admin' : 'Viewer'}
          </div>

          {/* Dark mode toggle (header shortcut) */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-150"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            id="header-dark-mode-btn"
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode
              ? <Sun className="w-[18px] h-[18px] text-amber-500" />
              : <Moon className="w-[18px] h-[18px]" />
            }
          </button>

          {/* Notification Bell */}
          <button
            className="relative p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150"
            aria-label="View notifications"
            id="notification-bell"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse-dot" />
          </button>

          {/* Avatar */}
          <button
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold shadow-sm hover:shadow-md hover:scale-105 transition-all duration-150 cursor-pointer"
            aria-label="User profile"
            id="user-avatar"
          >
            {role === 'admin' ? 'A' : 'V'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
