import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';
import axios from '../utils/axiosInstance';
import { toast } from 'react-toastify';
import ConfirmDel from './ConfirmDel';

const JENIS_OPTIONS = ['Luar Gedung', 'Dalam Gedung', 'Serah Terima', 'Kegiatan', 'Lain'];

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10';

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
          style: { backgroundColor: '#7c3aed', color: 'white' }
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
        style: { backgroundColor: '#7c3aed', color: 'white' }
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
    <div className="relative mb-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      {canDelete && (
        <div className="absolute right-3 top-3" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-8 z-10 min-w-28 overflow-hidden rounded-lg border border-slate-200 bg-white text-sm shadow-lg">
              <button
                className="block w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-50"
                onClick={openEditForm}
              >
                Edit
              </button>
              <button
                className="block w-full px-4 py-2 text-left text-red-600 hover:bg-red-50"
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

      <div className="mb-3 flex items-center gap-3 pr-8">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100">
          <svg className="h-5 w-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5.121 17.804A9 9 0 1118.88 17.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">{name}</p>
          <p className="truncate text-xs text-slate-500">{nip} · {location}</p>
        </div>
      </div>

      {foto.length > 0 && (
        <div className="mb-3 flex gap-2 overflow-x-auto">
          {foto.map((src, index) => {
            const path = typeof src === 'string' ? src : src.foto_path;
            return (
              <img
                key={index}
                src={`http://localhost:5000/uploads/${path}`}
                alt={`foto-${index}`}
                className="h-20 w-28 shrink-0 cursor-pointer rounded-lg object-cover transition hover:opacity-90"
                onClick={() => setSelectedImage(path)}
              />
            );
          })}
        </div>
      )}

      <div className="space-y-1 text-sm text-slate-700">
        <p><span className="font-medium text-slate-900">Jenis:</span> {jenis}</p>
        <p><span className="font-medium text-slate-900">Judul:</span> {judul}</p>
        <p><span className="font-medium text-slate-900">Cuaca:</span> {cuaca}</p>
        <p className="mt-2 whitespace-pre-wrap border-t border-slate-100 pt-2 leading-relaxed">{message}</p>
      </div>

      <div className="mt-3 text-right text-xs text-slate-500">
        {getDayName(date)} · {time} WIB · {new Date(date).toLocaleDateString('id-ID')}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={`http://localhost:5000/uploads/${selectedImage}`}
            alt="Preview"
            className="mx-auto max-h-[70vh] rounded-lg"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleManualDownload(selectedImage);
            }}
            className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100"
          >
            Download
          </button>
        </div>
      )}

      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div
            className="max-h-[90vh] w-full max-w-md space-y-4 overflow-auto rounded-xl bg-white p-5 shadow-xl"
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
                      className="h-full w-full rounded-lg object-cover"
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
                className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-sm file:font-medium file:text-slate-700 hover:file:bg-slate-200"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {previewBaru.map((src, i) => (
                  <div key={i} className="relative h-20 w-20">
                    <img src={src} alt={`preview-${i}`} className="h-full w-full rounded-lg object-cover" />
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
                className="flex-1 rounded-lg border border-slate-300 bg-white py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                onClick={handleSubmitUpdate}
                className="flex-1 rounded-lg bg-slate-900 py-2 text-sm font-medium text-white hover:bg-slate-700"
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
    </div>
  );
};

export default ReportCard;
