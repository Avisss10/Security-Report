import React, { useState, useEffect } from 'react';
import { LogOut, X } from 'lucide-react';

const ConLogout = ({ open, onClose, onConfirm }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (open) {
      setIsVisible(true);
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [open]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isAnimating ? 'bg-slate-900/40' : 'bg-slate-900/0'
      }`}
      onClick={handleBackdropClick}
    >
      <div 
        className={`relative bg-white rounded-xl shadow-xl max-w-sm w-full transform transition-all duration-300 ${
          isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >

        {/* Content */}
        <div className="p-8 text-center">
          {/* Icon */}
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
            <LogOut size={26} className="text-red-600" />
          </div>

          {/* Title */}
          <h2 className="mb-2 text-lg font-semibold text-slate-900">
            Konfirmasi Logout
          </h2>

          {/* Description */}
          <p className="mb-6 text-sm leading-relaxed text-slate-500">
            Apakah Anda yakin ingin keluar dari akun Anda? Anda perlu login kembali untuk mengakses fitur-fitur yang tersedia.
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
            >
              Ya, Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ConLogout;
