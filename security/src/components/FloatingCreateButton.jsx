import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { currentTheme } from '../utils/cabangTheme';

const FloatingCreateButton = () => {
  const navigate = useNavigate();
  const theme = currentTheme();

  return (
    <button
      aria-label="Buat laporan"
      className={`fixed bottom-24 right-6 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition ${theme.solid} ${theme.hover}`}
      onClick={() => navigate('/create')}
    >
      <Plus className="h-6 w-6" />
    </button>
  );
};

export default FloatingCreateButton;
