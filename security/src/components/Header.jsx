import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, UserRound } from 'lucide-react';
import { currentTheme } from '../utils/cabangTheme';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', Icon: LayoutDashboard },
  { name: 'Profile', path: '/profile', Icon: UserRound },
];

const Header = () => {
  const location = useLocation();
  const theme = currentTheme();

  const isActive = (path) => {
    return location.pathname === path || (path === '/dashboard' && location.pathname === '/');
  };

  return (
    <>
      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-40 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-2.5 px-4">
          <div className={`flex h-8 w-8 items-center justify-center rounded-xl shadow-sm ${theme.solid} ${theme.shadow}`}>
            <Shield className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-900">Security Report</span>
        </div>
      </header>

      {/* Bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-2xl justify-around px-6">
          {navItems.map(({ name, path, Icon }) => {
            const active = isActive(path);
            return (
              <Link
                key={name}
                to={path}
                className={`flex flex-col items-center justify-center gap-1 text-xs font-medium transition ${
                  active ? theme.text : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <span className={`flex h-8 w-14 items-center justify-center rounded-full transition ${active ? theme.soft : ''}`}>
                  <Icon className="h-5 w-5" />
                </span>
                {name}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Header;
