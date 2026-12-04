import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { MoreVertical, Clock, CloudSun } from 'lucide-react';
import axios from '../utils/axiosInstance';
import { toast } from 'react-toastify';
import ConfirmDel from './ConfirmDel';
import { currentTheme } from '../utils/cabangTheme';

const JENIS_OPTIONS = ['Luar Gedung', 'Dalam Gedung', 'Serah Terima', 'Kegiatan', 'Lain'];

const JENIS_CHIP = {
  'Luar Gedung': 'bg-sky-50 text-sky-700',
  'Dalam Gedung': 'bg-teal-50 text-teal-700',
  'Serah Terima': 'bg-amber-50 text-amber-700',
  'Kegiatan': 'bg-emerald-50 text-emerald-700',
  'Lain': 'bg-slate-100 text-slate-600',
};

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20';

const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || '?';

const ReportCard = ({
  id_laporan,
  name,
  nip,
  location,
  message,
  time,
  date,
  foto = [],
  jenis,
  judul,
  cuaca,
  canDelete = false,
  onDelete = () => {},
  onUpdate = () => {},
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const menuRef = useRef(null);
  const theme = currentTheme();
  const [fotoLamaTerhapus, setFotoLamaTerhapus] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    jenis_laporan: jenis,
    judul_laporan: judul,
    kondisi_cuaca: cuaca,
    deskripsi_laporan: message,
  });

  const [fotoLama, setFotoLama] = useState(foto);
  const [fotoBaru, setFotoBaru] = useState([]);
  const [previewBaru, setPreviewBaru] = useState([]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getDayName = (tanggal) => {
    return new Date(tanggal).toLocaleDateString('id-ID', { weekday: 'long' });
  };

  const handleFotoBaru = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = files.map((f) => URL.createObjectURL(f));

    // Validasi gabungan maksimal 5
    const total = fotoLama.length + fotoBaru.length + files.length;
    if (total > 5) {
      toast.error('Total maksimal 5 foto', {
        style: { backgroundColor: '#dc2626', color: 'white' }
      });
      return;
    }

    setFotoBaru((prev) => [...prev, ...files]);
    setPreviewBaru((prev) => [...prev, ...newPreviews]);
  };

  const handleDeleteFotoLama = (id_foto) => {
    setFotoLama(fotoLama.filter((f) => f.id_foto !== id_foto));
    setFotoLamaTerhapus((prev) => [...prev, id_foto]);
  };

  const handleSubmitUpdate = async () => {
    const id_user = localStorage.getItem('id_user');
    const totalFoto = fotoLama.length + fotoBaru.length;
    if (totalFoto > 5) {
      toast.error('Maksimal total 5 foto per laporan', {
        style: { backgroundColor: '#dc2626', color: 'white' }
      });
      return;
    }
    try {
      await axios.put(`http://localhost:5000/api/laporan/${id_laporan}`, {
        ...formData,
        id_user,
      });

      for (const id of fotoLamaTerhapus) {
        await axios.delete(`http://localhost:5000/api/laporan/foto/${id}`);
        toast.success('Foto berhasil dihapus', {
          style: { backgroundColor: '#4f46e5', color: 'white' }
        });
      }

      if (fotoBaru.length > 0) {
        const fd = new FormData();
        fd.append('id_laporan', id_laporan);
        fotoBaru.forEach((f) => fd.append('foto', f));
        await axios.post('http://localhost:5000/api/laporan/foto', fd);
      }

      const res = await axios.get(`http://localhost:5000/api/laporan/${id_laporan}`);
      res.data.canDelete = true;
      if (onUpdate) onUpdate(res.data);
      setShowEditForm(false);

      toast.success('Laporan berhasil diperbarui', {
        style: { backgroundColor: '#4f46e5', color: 'white' }
      });
    } catch (err) {
      // Gagal: tampilkan error saja, jangan lanjut ke pesan sukses
      toast.error('Gagal update laporan: ' + (err.response?.data?.message || err.message), {
        style: { backgroundColor: '#dc2626', color: 'white' }
      });
    }
  };

  const handleManualDownload = async (path) => {
    try {
      const response = await fetch(`http://localhost:5000/uploads/${path}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = path;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast.error('Gagal download gambar', {
        style: { backgroundColor: '#dc2626', color: 'white' }
      });
    }
  };

  const openEditForm = () => {
    setFormData({
      jenis_laporan: jenis,
      judul_laporan: judul,
      kondisi_cuaca: cuaca,
      deskripsi_laporan: message,
    });
    setFotoLama(foto);
    setFotoBaru([]);
    setPreviewBaru([]);
    setFotoLamaTerhapus([]);
    setShowEditForm(true);
    setShowMenu(false);
  };

  return (
    <article className="relative mb-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      {/* Header: identitas petugas */}
      <div className="flex items-center gap-3 pr-8">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${theme.solid}`}>
          {initials(name)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">{name}</p>
          <p className="truncate text-xs text-slate-500">{nip} · {location}</p>
        </div>
      </div>

      {canDelete && (
        <div className="absolute right-3 top-3" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-9 z-10 min-w-28 overflow-hidden rounded-xl border border-slate-200 bg-white text-sm shadow-lg">
              <button
                className="block w-full px-4 py-2.5 text-left text-slate-700 hover:bg-slate-50"
                onClick={openEditForm}
              >
                Edit
              </button>
              <button
                className="block w-full px-4 py-2.5 text-left text-red-600 hover:bg-red-50"
                onClick={() => {
                  setShowConfirm(true);
                  setShowMenu(false);
                }}
              >
                Hapus
              </button>
            </div>
          )}
        </div>
      )}

      {/* Judul & chip */}
      <h3 className="mt-4 text-base font-semibold leading-snug text-slate-900">{judul}</h3>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${JENIS_CHIP[jenis] || JENIS_CHIP['Lain']}`}>
          {jenis}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          <CloudSun className="h-3 w-3" />
          {cuaca}
        </span>
      </div>

      {/* Deskripsi */}
      <p className="mt-3 line-clamp-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">{message}</p>

      {/* Foto */}
      {foto.length > 0 && (
        <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
          {foto.map((src, index) => {
            const path = typeof src === 'string' ? src : src.foto_path;
            return (
              <img
                key={index}
                src={`http://localhost:5000/uploads/${path}`}
                alt={`foto-${index}`}
                className="h-20 w-28 shrink-0 cursor-pointer rounded-xl object-cover ring-1 ring-slate-200 transition hover:opacity-90"
                onClick={() => setSelectedImage(path)}
              />
            );
          })}
        </div>
      )}

      {/* Footer: waktu */}
      <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <Clock className="h-3.5 w-3.5" />
        <span>
          {getDayName(date)} · {time} WIB · {new Date(date).toLocaleDateString('id-ID')}
        </span>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={`http://localhost:5000/uploads/${selectedImage}`}
            alt="Preview"
            className="mx-auto max-h-[70vh] rounded-2xl"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleManualDownload(selectedImage);
            }}
            className="mt-4 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-100"
          >
            Download
          </button>
        </div>
      )}

      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 sm:items-center sm:p-4">
          <div
            className="max-h-[90vh] w-full max-w-md space-y-4 overflow-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold text-slate-900">Edit Laporan</h2>

            <select
              value={formData.jenis_laporan}
              onChange={(e) => setFormData({ ...formData, jenis_laporan: e.target.value })}
              className={inputClass}
            >
              <option value="">Jenis</option>
              {JENIS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Judul"
              value={formData.judul_laporan}
              onChange={(e) => setFormData({ ...formData, judul_laporan: e.target.value })}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Cuaca"
              value={formData.kondisi_cuaca}
              onChange={(e) => setFormData({ ...formData, kondisi_cuaca: e.target.value })}
              className={inputClass}
            />
            <textarea
              placeholder="Deskripsi"
              value={formData.deskripsi_laporan}
              onChange={(e) => setFormData({ ...formData, deskripsi_laporan: e.target.value })}
              className={`${inputClass} h-40 resize-none`}
            />

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Foto tersimpan</p>
              <div className="flex flex-wrap gap-2">
                {fotoLama.map((f, i) => (
                  <div key={i} className="relative h-20 w-20">
                    <img
                      src={`http://localhost:5000/uploads/${f.foto_path}`}
                      className="h-full w-full rounded-xl object-cover"
                    />
                    <button
                      onClick={() => handleDeleteFotoLama(f.id_foto)}
                      className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white shadow"
                      title="Hapus"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Tambah foto</p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFotoBaru}
                className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-xl file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {previewBaru.map((src, i) => (
                  <div key={i} className="relative h-20 w-20">
                    <img src={src} alt={`preview-${i}`} className="h-full w-full rounded-xl object-cover" />
                    <button
                      onClick={() => {
                        setFotoBaru((prev) => prev.filter((_, idx) => idx !== i));
                        setPreviewBaru((prev) => prev.filter((_, idx) => idx !== i));
                      }}
                      className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white shadow"
                      title="Hapus"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowEditForm(false)}
                className="flex-1 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                onClick={handleSubmitUpdate}
                className={`flex-1 rounded-xl py-2.5 text-sm font-semibold text-white shadow-sm ${theme.solid} ${theme.hover} ${theme.shadow}`}
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDel
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => {
          onDelete();
          setShowConfirm(false);
        }}
      />
    </article>
  );
};

export default ReportCard;
