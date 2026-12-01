import React from 'react';
import { ui } from '../../styles/ui';

const ContentHeader = ({ cabangOptions, selectedCabang, onCabangChange, onSearch }) => {
  return (
    <div className={ui.pageHeader}>
      <div>
        <h2 className={ui.pageTitle}>Dashboard</h2>
        <p className="mt-1 text-sm text-slate-500">Laporan harian hari ini</p>
      </div>
      <div className="flex items-center gap-2">
        <select
          id="cabang-select"
          value={selectedCabang}
          onChange={(e) => onCabangChange(e.target.value)}
          className={`${ui.input} w-56`}
        >
          <option value="">Semua Cabang</option>
          {cabangOptions.map((cabang) => (
            <option key={cabang} value={cabang}>
              {cabang}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ContentHeader;
