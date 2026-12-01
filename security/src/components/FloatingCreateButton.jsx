import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FloatingCreateButton = () => {
  const navigate = useNavigate();

  return (
    <button
      aria-label="Buat laporan"
      className="fixed bottom-24 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition hover:bg-slate-700"
      onClick={() => navigate('/create')}
    >
      <Plus className="h-6 w-6" />
    </button>
  );
};

export default FloatingCreateButton;
