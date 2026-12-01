import React from 'react';
import { ui } from '../../styles/ui';

const ArcHeader = () => (
  <div className={ui.pageHeader}>
    <div>
      <h2 className={ui.pageTitle}>Archive</h2>
      <p className="mt-1 text-sm text-slate-500">Arsip dan filter laporan</p>
    </div>
  </div>
);

export default ArcHeader;
