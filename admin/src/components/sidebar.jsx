import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BiHome,
  BiShieldAlt,
  BiBuilding,
  BiArchive,
  BiUser,
  BiUserCheck,
  BiLogOut
} from 'react-icons/bi';

const navItem = (active) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
    active
      ? 'bg-red-50 text-[#D62027]'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`;

const Sidebar = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard' || location.pathname === '/';
  const isSuper = JSON.parse(localStorage.getItem('user') || '{}').id_level === 3;

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white">
      <div className="flex items-center gap-3 px-6 py-6">
        <img src="/telkom-logo.png" alt="Telkom Indonesia" className="h-9" />
        <div className="h-6 w-px bg-slate-200" />
        <span className="text-sm font-semibold tracking-tight text-slate-900">Security Report</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3">
        <Link to="/dashboard" className={navItem(isDashboard)}>
          <BiHome className="text-lg" />
          Dashboard
        </Link>
        <Link to="/security" className={navItem(location.pathname === '/security')}>
          <BiShieldAlt className="text-lg" />
          Security
        </Link>
        <Link to="/cabang" className={navItem(location.pathname === '/cabang')}>
          <BiBuilding className="text-lg" />
          Cabang
        </Link>
        <Link to="/archive" className={navItem(location.pathname === '/archive')}>
          <BiArchive className="text-lg" />
          Archive
        </Link>
        {isSuper && (
          <Link to="/kelola-admin" className={navItem(location.pathname === '/kelola-admin')}>
            <BiUserCheck className="text-lg" />
            Kelola Admin
          </Link>
        )}
        <Link to="/profile" className={navItem(location.pathname === '/profile')}>
          <BiUser className="text-lg" />
          Profile
        </Link>

        <Link
          to="/logout"
          className="mb-4 mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-[#D62027]"
        >
          <BiLogOut className="text-lg" />
          Logout
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
