import React, { useState } from 'react';
import { User, MapPin, LogOut, BadgeCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ConLogout from './ConLogout';

const ProfileHeader = () => {
  const navigate = useNavigate();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const userInfo = {
    name: localStorage.getItem('nama_user') || '-',
    nip: localStorage.getItem('nip') || '-',
    location: localStorage.getItem('nama_cabang') || '-',
  };

  // Fungsi normalisasi nama cabang
  const normalize = (str) => (str || '').toLowerCase().replace(/\s+/g, ' ').trim();

  // Fungsi untuk mapping warna cabang (dengan partial match)
  const getCabangColor = (cabang) => {
    const merah = ['Witel', 'STO Tanjung Priok'];
    const hijau = ['STO Mangga Besar', 'Pademangan', 'Mangga Dua'];
    const ungu = ['STO Cilincing', 'STO Marunda', 'Gudang Marunda'];
    const biru = ['STO Sunter', 'STO Kelapa Gading', 'Yanum Kelapa Gading'];
    const hitam = ['STO Kota', 'STO Muara Karang'];

    const norm = normalize(cabang);
    if (merah.map(normalize).some(n => norm.includes(n))) return 'bg-red-500';
    if (hijau.map(normalize).some(n => norm.includes(n))) return 'bg-green-500';
    if (ungu.map(normalize).some(n => norm.includes(n))) return 'bg-purple-700';
    if (biru.map(normalize).some(n => norm.includes(n))) return 'bg-blue-500';
    if (hitam.map(normalize).some(n => norm.includes(n))) return 'bg-slate-900';
    return 'bg-slate-300'; // default
  };

  const handleLogoutClick = () => {
    setLogoutModalOpen(true);
  };

  const handleCloseModal = () => {
    setLogoutModalOpen(false);
  };

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    localStorage.clear();
    navigate('/login');
  };

  const infoItems = [
    { label: 'Nama', value: userInfo.name, Icon: User },
    { label: 'NIP', value: userInfo.nip, Icon: BadgeCheck },
    { label: 'Cabang', value: userInfo.location, Icon: MapPin },
  ];

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Cover: warna sesuai cabang */}
      <div className={`h-24 ${getCabangColor(userInfo.location)}`}></div>

      {/* Logout Button */}
      <button
        onClick={handleLogoutClick}
        className="absolute right-4 top-4 flex items-center gap-1 rounded-md bg-white/20 px-2.5 py-1 text-sm font-medium text-white backdrop-blur hover:bg-white/30"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>

      {/* Profile Content */}
      <div className="px-6 pb-6">
        {/* Avatar */}
        <div className="-mt-12 mb-5 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-slate-100 shadow">
            <User className="h-12 w-12 text-slate-400" />
          </div>
        </div>

        {/* Info */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {infoItems.map(({ label, value, Icon }) => (
            <div key={label} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
                <Icon className="h-4 w-4 text-slate-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                <p className="truncate text-sm font-medium text-slate-900">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConLogout
        open={logoutModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
};

export default ProfileHeader;
