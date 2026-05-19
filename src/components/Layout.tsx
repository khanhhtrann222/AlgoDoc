import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store';
import { Search, ShieldAlert, LogOut, Sun, Moon } from 'lucide-react';

export function Layout({ children }: { children: React.ReactNode }) {
  const { role, logout, searchQuery, setSearchQuery, isDarkMode, toggleDarkMode } = useAppStore();
  const location = useLocation();

  useEffect(() => {
     if (isDarkMode) document.documentElement.classList.add('dark');
     else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-body)]">
      <header className="bg-[var(--bg-surface)] border-b border-[var(--border)] sticky top-0 z-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link to="/" className="font-bold text-lg text-[var(--text-primary)] tracking-tight">ArchiveOJ</Link>
            <nav className="space-x-4 hidden md:flex text-sm font-medium">
              <Link to="/" className={`text-[var(--text-muted)] hover:text-[var(--primary)] ${location.pathname === '/' ? 'text-[var(--primary)]' : ''}`}>Problems</Link>
              <Link to="/about" className="text-[var(--text-muted)] hover:text-[var(--primary)]">About</Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4 flex-1 justify-end">
            <div className="relative max-w-sm w-full hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tags, names, content..."
                className="w-full pl-9 pr-3 py-1.5 text-sm border border-[var(--border)] rounded focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] bg-[var(--bg-body)] text-[var(--text-primary)] transition-colors"
              />
            </div>
            
            <button onClick={toggleDarkMode} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 rounded-full bg-[var(--bg-body)]">
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {role === 'guest' ? (
              <Link to="/admin" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--primary)]">Login</Link>
            ) : (
              <div className="flex items-center space-x-3 text-sm">
                <span className="flex items-center text-[#d9534f] font-semibold"><ShieldAlert className="w-4 h-4 mr-1" /> {role}</span>
                <Link to="/admin" className="text-[var(--text-muted)] hover:text-[var(--primary)] font-medium border-l border-[var(--border)] pl-3">Admin Panel</Link>
                <button onClick={logout} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]" title="Logout"><LogOut className="w-4 h-4" /></button>
              </div>
            )}
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex w-full max-w-7xl mx-auto items-start">
        {children}
      </main>
    </div>
  );
}
