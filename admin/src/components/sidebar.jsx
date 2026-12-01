import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BiHome,
  BiShieldAlt,
  BiBuilding,
  BiArchive,
  BiLogOut
} from 'react-icons/bi';

const navItem = (active) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
    active
      ? 'bg-slate-900 text-white'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`;

const Sidebar = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard' || location.pathname === '/';

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 px-5 py-6">
        <BiShieldAlt className="text-2xl text-slate-900" />
        <h2 className="text-base font-semibold text-slate-900">Security Report</h2>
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

        <Link
          to="/logout"
          className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <BiLogOut className="text-lg" />
          Logout
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
