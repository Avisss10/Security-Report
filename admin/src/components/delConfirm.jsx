import React from 'react';
import { ui } from '../styles/ui';

const ConfirmModal = ({ isOpen, onConfirm, onCancel, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
        <p className="mb-6 text-center text-sm text-slate-700">{message}</p>
        <div className="flex justify-center gap-3">
          <button className={ui.btnSecondary} onClick={onCancel}>Batal</button>
          <button className={ui.btnDanger} onClick={onConfirm}>Hapus</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
