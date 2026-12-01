import React, { useState, useRef, useEffect } from 'react';
import { BiUser, BiDotsHorizontalRounded, BiTrash } from 'react-icons/bi';
import { ui } from '../../styles/ui';

// Warna garis kiri per cabang (dipertahankan dari versi sebelumnya)
const CABANG_BORDER = [
  { names: ['Witel', 'STO Tanjung Priok'], cls: 'border-l-red-500' },
  { names: ['STO Mangga Besar', 'Pademangan', 'Mangga Dua'], cls: 'border-l-green-500' },
  { names: ['STO Cilincing', 'STO Marunda', 'Gudang Marunda'], cls: 'border-l-purple-700' },
  { names: ['STO Sunter', 'STO Kelapa Gading', 'Yanum Kelapa Gading'], cls: 'border-l-blue-500' },
  { names: ['STO Kota', 'STO Muara Karang'], cls: 'border-l-black' },
];

const Post = ({
  nama_user,
  nip,
  nama_cabang,
  deskripsi,
  jenis,
  judul,
  cuaca,
  hari,
  tanggal,
  waktu,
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
      className={`relative rounded-xl border border-l-4 border-slate-200 bg-white p-5 shadow-sm ${getBorderClass(nama_cabang)}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <BiUser className="text-xl" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{nama_user}</p>
            <p className="text-xs text-slate-500">
              @{nip} · {nama_cabang}
            </p>
          </div>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={toggleMenu}
            className="rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <BiDotsHorizontalRounded className="text-xl" />
          </button>
          {isMenuOpen && (
            <div className="absolute right-0 top-full z-10 mt-1 min-w-40 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
              <button
                onClick={handleDelete}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
              >
                <BiTrash />
                Delete Post
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-700">
        {foto_list && foto_list.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {foto_list.map((foto, index) => (
              <img
                key={index}
                src={`http://localhost:5000/uploads/${foto}`}
                alt={`Foto ${index + 1}`}
                className="h-24 w-36 cursor-pointer rounded-lg object-cover transition hover:opacity-90"
                onClick={() => window.open(`http://localhost:5000/uploads/${foto}`, '_blank')}
              />
            ))}
          </div>
        )}
        <p><span className="font-medium text-slate-900">Jenis:</span> {jenis}</p>
        <p><span className="font-medium text-slate-900">Judul:</span> {judul}</p>
        <p><span className="font-medium text-slate-900">Cuaca:</span> {cuaca}</p>
        <p className="whitespace-pre-line border-t border-slate-100 pt-3 leading-relaxed">{deskripsi}</p>
      </div>

      <div className="mt-4 flex justify-end text-xs text-slate-500">
        <span>{hari} • {formatJam(waktu)} • {formatTanggal(tanggal)}</span>
      </div>

      {isConfirmOpen && (
        <div className={ui.overlay}>
          <div className="w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-xl">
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
