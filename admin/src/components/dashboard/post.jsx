import React, { useState, useRef, useEffect } from 'react';
import { BiDotsHorizontalRounded, BiTrash } from 'react-icons/bi';
import { ui, jenisColor, cuacaColor } from '../../styles/ui';

// Warna garis kiri per cabang (dipertahankan dari versi sebelumnya)
const CABANG_BORDER = [
  { names: ['Witel', 'STO Tanjung Priok'], cls: 'border-l-red-500' },
  { names: ['STO Mangga Besar', 'Pademangan', 'Mangga Dua'], cls: 'border-l-green-500' },
  { names: ['STO Cilincing', 'STO Marunda', 'Gudang Marunda'], cls: 'border-l-teal-600' },
  { names: ['STO Sunter', 'STO Kelapa Gading', 'Yanum Kelapa Gading'], cls: 'border-l-blue-500' },
  { names: ['STO Kota', 'STO Muara Karang'], cls: 'border-l-black' },
];

const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';

const Post = ({
  nama_user,
  nip,
  nama_cabang,
  deskripsi,
  jenis,
  judul,
  cuaca,
  waktu,
  tanggal,
  foto_list,
  onDelete
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const menuRef = useRef(null);

  const getBorderClass = (namaCabang) => {
    const found = CABANG_BORDER.find(({ names }) =>
      names.some((name) => namaCabang.includes(name))
    );
    return found ? found.cls : 'border-l-slate-200';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleDelete = () => {
    setIsConfirmOpen(true);
    setIsMenuOpen(false);
  };

  const handleConfirmDelete = () => {
    onDelete();
    setIsConfirmOpen(false);
  };

  const handleCancelDelete = () => {
    setIsConfirmOpen(false);
  };

  const formatTanggal = (isoDate) => {
    const d = new Date(isoDate);
    return d.toLocaleDateString('id-ID');
  };

  const formatHari = (isoDate) => {
    return new Date(isoDate).toLocaleDateString('id-ID', { weekday: 'long' });
  };

  const formatJam = (jamString) => {
    const [hour, minute] = jamString.split(':');
    return `${hour}:${minute} WIB`;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      className={`relative rounded-2xl border border-l-4 border-slate-200/80 bg-white p-5 shadow-sm ${getBorderClass(nama_cabang)}`}
    >
      {/* Header: petugas */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            {initials(nama_user)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">{nama_user}</p>
            <p className="truncate text-xs text-slate-500">
              {nip} · {nama_cabang}
            </p>
          </div>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={toggleMenu}
            className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <BiDotsHorizontalRounded className="text-xl" />
          </button>
          {isMenuOpen && (
            <div className="absolute right-0 top-full z-10 mt-1 min-w-40 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
              <button
                onClick={handleDelete}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
              >
                <BiTrash />
                Hapus laporan
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Judul & chip */}
      <h3 className="mt-4 text-base font-semibold leading-snug text-slate-900">{judul}</h3>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className={`${ui.badge} ${jenisColor[jenis?.toLowerCase()] || 'bg-slate-100 text-slate-600'}`}>
          {jenis}
        </span>
        <span className={`${ui.badge} ${cuacaColor[cuaca?.toLowerCase()] || 'bg-slate-100 text-slate-600'}`}>
          {cuaca}
        </span>
      </div>

      <p className="mt-3 line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{deskripsi}</p>

      {foto_list && foto_list.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {foto_list.map((foto, index) => (
            <img
              key={index}
              src={`http://localhost:5000/uploads/${foto}`}
              alt={`Foto ${index + 1}`}
              className="h-20 w-28 cursor-pointer rounded-xl object-cover ring-1 ring-slate-200 transition hover:opacity-90"
              onClick={() => window.open(`http://localhost:5000/uploads/${foto}`, '_blank')}
            />
          ))}
        </div>
      )}

      {/* Footer: waktu */}
      <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        {formatHari(tanggal)} · {formatJam(waktu)} · {formatTanggal(tanggal)}
      </div>

      {isConfirmOpen && (
        <div className={ui.overlay}>
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
            <h3 className="mb-2 text-lg font-semibold text-slate-900">Konfirmasi</h3>
            <p className="mb-6 text-sm text-slate-500">Yakin ingin menghapus laporan ini?</p>
            <div className="flex justify-center gap-3">
              <button onClick={handleCancelDelete} className={ui.btnSecondary}>Batal</button>
              <button onClick={handleConfirmDelete} className={ui.btnDanger}>Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
