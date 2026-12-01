import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Profile', path: '/profile' },
  ];

  const isActive = (path) => {
    return location.pathname === path || (path === '/dashboard' && location.pathname === '/');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-2xl px-4 pt-3">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900">
            <Shield className="h-4 w-4 text-white" />
          </div>
          <div className="text-xs font-semibold leading-tight tracking-widest text-slate-900">
            SECURITY REPORT
          </div>
        </div>

        {/* Tab navigation */}
        <nav className="mt-3 flex justify-around">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center pb-2 text-sm transition ${
                isActive(item.path) ? 'font-semibold text-slate-900' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>{item.name}</span>
              <span
                className={`mt-1.5 h-0.5 w-8 rounded-full ${
                  isActive(item.path) ? 'bg-slate-900' : 'bg-transparent'
                }`}
              ></span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
