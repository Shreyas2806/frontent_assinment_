import React, { useState } from 'react';
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb, TrendingUp,
  Menu, X, Sun, Moon, Shield, Eye, ChevronDown, Sparkles,
} from 'lucide-react';
import useStore from '../../store/useStore';

const navItems = [
  { id: 'dashboard',     label: 'Dashboard',     icon: LayoutDashboard },
  { id: 'transactions',  label: 'Transactions',  icon: ArrowLeftRight  },
  { id: 'insights',      label: 'Insights',       icon: Lightbulb       },
];

const SidebarContent = ({ onNavClick }) => {
  const { activePage, setActivePage, role, setRole, darkMode, toggleDarkMode } = useStore();
  const [roleOpen, setRoleOpen] = useState(false);

  const handleNav = (id) => { setActivePage(id); onNavClick?.(); };

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Logo ── */}
      <div className="px-5 py-5 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/25 flex-shrink-0">
            <TrendingUp className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <div className="min-w-0">
            <span className="text-[17px] font-bold text-gradient-blue tracking-tight">FinFlow</span>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5 truncate">
              Track smarter. Spend better.
            </p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-7 pb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
          Menu
        </p>
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleNav(id)}
            className={`nav-item w-full text-left group ${activePage === id ? 'active' : ''}`}
            aria-current={activePage === id ? 'page' : undefined}
            id={`nav-${id}`}
          >
            <span className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${
              activePage === id
                ? 'bg-brand-100 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400'
                : 'bg-slate-100/70 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500 group-hover:bg-slate-200/60 dark:group-hover:bg-slate-700/50 group-hover:text-slate-600 dark:group-hover:text-slate-300'
            }`}>
              <Icon size={15} />
            </span>
            <span>{label}</span>
            {activePage === id && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500 dark:bg-brand-400 animate-pulse-dot" />
            )}
          </button>
        ))}
      </nav>

      {/* ── Footer Controls ── */}
      <div className="p-4 space-y-2 border-t border-slate-100 dark:border-slate-800/80">

        {/* Role Switcher */}
        <div className="relative">
          <button
            onClick={() => setRoleOpen((v) => !v)}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/50 transition-colors duration-150 text-sm"
            aria-expanded={roleOpen}
            aria-haspopup="listbox"
          >
            {role === 'admin'
              ? <Shield className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
              : <Eye className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
            }
            <span className="flex-1 text-left font-medium text-slate-700 dark:text-slate-200 capitalize text-sm">
              {role}
            </span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold tracking-wide ${
              role === 'admin'
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400'
                : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
            }`}>
              {role === 'admin' ? 'ADMIN' : 'VIEW'}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${roleOpen ? 'rotate-180' : ''}`} />
          </button>

          {roleOpen && (
            <div
              className="absolute bottom-full left-0 mb-2 w-full bg-white dark:bg-slate-900 rounded-xl shadow-card-lg border border-slate-100 dark:border-slate-700/60 overflow-hidden z-50 animate-scale-in"
              role="listbox"
            >
              {(['admin', 'viewer']).map((r) => (
                <button
                  key={r}
                  role="option"
                  aria-selected={role === r}
                  onClick={() => { setRole(r); setRoleOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-100 ${
                    role === r
                      ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {r === 'admin'
                    ? <Shield className="w-4 h-4" />
                    : <Eye className="w-4 h-4" />
                  }
                  <span className="capitalize flex-1 text-left">{r === 'admin' ? 'Admin (Full Access)' : 'Viewer (Read Only)'}</span>
                  {role === r && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/50 transition-colors duration-150 text-sm"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          id="dark-mode-toggle"
        >
          {darkMode
            ? <Sun className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
            : <Moon className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          }
          <span className="flex-1 text-left font-medium text-slate-700 dark:text-slate-200">
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </span>
          {/* Toggle pill */}
          <div className={`relative w-9 h-5 rounded-full transition-colors duration-300 flex-shrink-0 ${
            darkMode ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-700'
          }`}>
            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
              darkMode ? 'left-[18px]' : 'left-0.5'
            }`} />
          </div>
        </button>
      </div>
    </div>
  );
};

const Sidebar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-slate-900 rounded-xl shadow-card-md border border-slate-100 dark:border-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="sidebar-overlay lg:hidden animate-fade-in-fast"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={`sidebar lg:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-3 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Close navigation menu"
        >
          <X className="w-4 h-4" />
        </button>
        <SidebarContent onNavClick={() => setMobileOpen(false)} />
      </aside>

      {/* Desktop Sidebar */}
      <aside className="sidebar hidden lg:flex">
        <SidebarContent />
      </aside>
    </>
  );
};

export default Sidebar;
